import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import test from "node:test";
import { calculateOrderTotals, formatInr } from "../src/lib/money";
import { addressSchema, indianPhoneSchema, indianPinSchema } from "../src/lib/validation";
import { createIsolatedDb } from "../src/server/db";
import {
  createOrderAtomic,
  getAuthorizedOrderByNumber,
  updateOrderFulfilmentStatus,
} from "../src/server/orders";
import { generateWatermarkedSamplePdf } from "../src/server/pdf";
import { applySimulatedPaymentEvent } from "../src/server/providers/payment";
import { seedDatabase } from "../src/server/seed-data";

function makeTempDbPath(name: string): string {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), `kova-test-${name}-`));
  return path.join(dir, "test.sqlite");
}

const sampleAddress = {
  fullName: "Test Researcher",
  email: "tester@example.com",
  phone: "9876543210",
  line1: "42 MG Road Demo Wing",
  city: "Bengaluru",
  state: "Karnataka",
  pinCode: "560001",
};

test("pricing boundaries and integer paise formatting", () => {
  assert.equal(formatInr(125000), "₹1,250");
  assert.equal(formatInr(1045000), "₹10,450");

  const qty2 = calculateOrderTotals([
    {
      variantId: "v1",
      productId: "p1",
      sku: "SKU-1",
      productName: "Item 1",
      variantLabel: "5 mg",
      unitPricePaise: 100000,
      qty: 2,
    },
  ]);
  assert.equal(qty2.discountPaise, 0);

  const qty3 = calculateOrderTotals([
    {
      variantId: "v1",
      productId: "p1",
      sku: "SKU-1",
      productName: "Item 1",
      variantLabel: "5 mg",
      unitPricePaise: 100000,
      qty: 3,
    },
  ]);
  assert.equal(qty3.lines[0]?.discountPercent, 5);
  assert.equal(qty3.discountPaise, 15000);

  const qty5 = calculateOrderTotals([
    {
      variantId: "v1",
      productId: "p1",
      sku: "SKU-1",
      productName: "Item 1",
      variantLabel: "5 mg",
      unitPricePaise: 100000,
      qty: 5,
    },
  ]);
  assert.equal(qty5.lines[0]?.discountPercent, 10);
  assert.equal(qty5.discountPaise, 50000);

  const qty10 = calculateOrderTotals([
    {
      variantId: "v1",
      productId: "p1",
      sku: "SKU-1",
      productName: "Item 1",
      variantLabel: "5 mg",
      unitPricePaise: 100000,
      qty: 10,
    },
  ]);
  assert.equal(qty10.lines[0]?.discountPercent, 15);
  assert.equal(qty10.discountPaise, 150000);
  assert.equal(qty10.shippingPaise, 19900); // ₹10,000 - 15% = ₹8,500 (below ₹10,000 free-shipping threshold)
  assert.equal(qty10.totalPaise, 850000 + 19900);
});

test("isolated exact order: 2x₹1,250 + 1x₹750 = ₹3,250, idempotent double-submit", () => {
  const dbPath = makeTempDbPath("exact-order");
  const db = createIsolatedDb(dbPath);
  seedDatabase(db);

  const first = createOrderAtomic(db, {
    idempotencyKey: "idem-exact-3250-key",
    paymentMethod: "demo_online",
    address: sampleAddress,
    disableFeesAndDiscounts: true,
    lines: [
      { variantId: "var-kv-101-5mg", qty: 2 }, // ₹1,250 x 2
      { variantId: "var-kv-102-2mg", qty: 1 }, // ₹750 x 1
    ],
  });
  assert.equal(first.ok, true);
  if (!first.ok) return;

  assert.equal(first.order.duplicate, false);
  assert.equal(first.order.totals.lines.length, 2);
  assert.equal(first.order.totals.unitCount, 3);
  assert.equal(first.order.totals.totalPaise, 325000);

  // Double click with same idempotency key returns same order
  const second = createOrderAtomic(db, {
    idempotencyKey: "idem-exact-3250-key",
    paymentMethod: "demo_online",
    address: sampleAddress,
    disableFeesAndDiscounts: true,
    lines: [
      { variantId: "var-kv-101-5mg", qty: 2 },
      { variantId: "var-kv-102-2mg", qty: 1 },
    ],
  });
  assert.equal(second.ok, true);
  if (!second.ok) return;
  assert.equal(second.order.duplicate, true);
  assert.equal(second.order.id, first.order.id);

  const count = (db.prepare("SELECT COUNT(*) as c FROM orders").get() as { c: number }).c;
  assert.equal(count, 1);

  // Stock decremented once only (18 -> 16)
  const stock101 = (
    db.prepare("SELECT stock_qty FROM product_variants WHERE id = 'var-kv-101-5mg'").get() as {
      stock_qty: number;
    }
  ).stock_qty;
  assert.equal(stock101, 16);

  // Restart persistence check
  db.close();
  const reopened = createIsolatedDb(dbPath);
  const fetched = getAuthorizedOrderByNumber(reopened, first.order.orderNumber, {
    guestToken: first.order.guestTrackingToken,
  });
  assert.ok(fetched);
  assert.equal(fetched.totalPaise, 325000);
  reopened.close();
});

test("last-item stock guard prevents overselling", () => {
  const dbPath = makeTempDbPath("last-item");
  const db = createIsolatedDb(dbPath);
  seedDatabase(db);

  // var-kv-103-5mg is seeded with stock_qty = 1
  const win = createOrderAtomic(db, {
    idempotencyKey: "idem-race-winner-1",
    paymentMethod: "cod",
    address: sampleAddress,
    lines: [{ variantId: "var-kv-103-5mg", qty: 1 }],
  });
  assert.equal(win.ok, true);

  const lose = createOrderAtomic(db, {
    idempotencyKey: "idem-race-loser-2",
    paymentMethod: "cod",
    address: sampleAddress,
    lines: [{ variantId: "var-kv-103-5mg", qty: 1 }],
  });
  assert.equal(lose.ok, false);
  if (!lose.ok) {
    assert.equal(lose.code, "OUT_OF_STOCK");
  }
  const stock = (
    db.prepare("SELECT stock_qty FROM product_variants WHERE id = 'var-kv-103-5mg'").get() as {
      stock_qty: number;
    }
  ).stock_qty;
  assert.equal(stock, 0);
  db.close();
});

test("failed payment retry, event idempotency, ownership checks & admin status timeline", () => {
  const dbPath = makeTempDbPath("pay-auth");
  const db = createIsolatedDb(dbPath);
  seedDatabase(db);

  db.prepare(
    `INSERT INTO users (id, name, email, password_hash, role) VALUES ('user-owner', 'Owner', 'owner@example.com', 'hash', 'customer')`
  ).run();
  db.prepare(
    `INSERT INTO users (id, name, email, password_hash, role) VALUES ('user-stranger', 'Stranger', 'stranger@example.com', 'hash', 'customer')`
  ).run();

  const res = createOrderAtomic(db, {
    idempotencyKey: "idem-pay-test-01",
    paymentMethod: "demo_online",
    userId: "user-owner",
    address: sampleAddress,
    disableFeesAndDiscounts: true,
    lines: [{ variantId: "var-kv-101-5mg", qty: 1 }],
  });
  assert.equal(res.ok, true);
  if (!res.ok) return;

  // Fail first, then retry success
  const fail = applySimulatedPaymentEvent(db, {
    orderId: res.order.id,
    outcome: "failed",
    providerEventId: "evt-fail-1",
    expectedAmountPaise: 125000,
  });
  assert.equal(fail.ok, true);
  if (fail.ok) assert.equal(fail.paymentStatus, "failed");

  const pay = applySimulatedPaymentEvent(db, {
    orderId: res.order.id,
    outcome: "succeeded",
    providerEventId: "evt-ok-2",
    expectedAmountPaise: 125000,
  });
  assert.equal(pay.ok, true);
  if (pay.ok) assert.equal(pay.paymentStatus, "paid");

  // Duplicate event is ignored safely
  const dup = applySimulatedPaymentEvent(db, {
    orderId: res.order.id,
    outcome: "succeeded",
    providerEventId: "evt-ok-2",
    expectedAmountPaise: 125000,
  });
  assert.equal(dup.ok, true);
  if (dup.ok) assert.equal(dup.duplicate, true);

  // Ownership checks
  assert.equal(
    getAuthorizedOrderByNumber(db, res.order.orderNumber, { guestToken: "wrong-token" }),
    null
  );
  assert.equal(
    getAuthorizedOrderByNumber(db, res.order.orderNumber, { userId: "user-stranger" }),
    null
  );
  assert.ok(
    getAuthorizedOrderByNumber(db, res.order.orderNumber, { userId: "user-owner" })
  );
  assert.ok(
    getAuthorizedOrderByNumber(db, res.order.orderNumber, {
      guestToken: res.order.guestTrackingToken,
    })
  );

  // Admin status update updates timeline
  const updated = updateOrderFulfilmentStatus(db, {
    orderId: res.order.id,
    fulfilmentStatus: "dispatched",
    trackingRef: "DEMO-BLR-901",
    actorEmail: "admin@example.com",
  });
  assert.ok(updated);
  assert.equal(updated.fulfilmentStatus, "dispatched");
  assert.equal(updated.trackingRef, "DEMO-BLR-901");
  assert.ok(updated.events.some((e) => e.status === "dispatched"));
  db.close();
});

test("Indian PIN/phone validation and watermarked PDF generation", async () => {
  assert.equal(indianPinSchema.safeParse("560001").success, true);
  assert.equal(indianPinSchema.safeParse("012345").success, false);
  assert.equal(indianPhoneSchema.safeParse("+91 98765 43210").success, true);
  assert.equal(indianPhoneSchema.safeParse("12345").success, false);
  assert.equal(addressSchema.safeParse(sampleAddress).success, true);

  const bytes = await generateWatermarkedSamplePdf({
    id: "doc-test",
    batchCode: "KVL-TEST-1",
    productName: "KV-101 Demo",
    shortCode: "KV-101",
    categoryName: "Reference Fragments",
    status: "available",
    purityDemoValue: "99.2% (sample)",
    identityMethod: "Synthetic LC-MS",
    issuedDate: "2026-12-30",
    summary: "Unit test watermarked sample PDF.",
  });
  assert.equal(Buffer.from(bytes.slice(0, 5)).toString("ascii"), "%PDF-");
  assert.ok(bytes.length > 1000);
});
