"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  useSyncExternalStore,
} from "react";
import { siteConfig } from "@/config/site";

export interface CartItemLocal {
  variantId: string;
  productId: string;
  productSlug: string;
  productName: string;
  variantLabel: string;
  sku: string;
  imageUrl: string;
  unitPricePaise: number;
  qty: number;
}

export interface ClientUser {
  id: string;
  name: string;
  email: string;
  phone: string;
  institution: string;
  role: "customer" | "admin";
}

interface StoreContextValue {
  items: CartItemLocal[];
  itemCount: number;
  subtotalPaise: number;
  savedSlugs: string[];
  cartOpen: boolean;
  setCartOpen: (open: boolean) => void;
  addItem: (item: Omit<CartItemLocal, "qty">, qty?: number, openDrawer?: boolean) => void;
  updateQty: (variantId: string, qty: number) => void;
  removeItem: (variantId: string) => void;
  clearCart: () => void;
  toggleSaved: (slug: string) => void;
  isSaved: (slug: string) => boolean;
  toast: string | null;
  notify: (msg: string) => void;
  user: ClientUser | null;
  setUser: (user: ClientUser | null) => void;
  hydrated: boolean;
}

const CART_KEY = `${siteConfig.storagePrefix}_cart`;
const SAVED_KEY = `${siteConfig.storagePrefix}_saved`;
const LOCAL_EVENT = `${siteConfig.storagePrefix}_store_change`;

const EMPTY_RAW_CART = "[]";
const EMPTY_RAW_SAVED = "[]";

function subscribeStorage(onChange: () => void): () => void {
  window.addEventListener("storage", onChange);
  window.addEventListener(LOCAL_EVENT, onChange);
  return () => {
    window.removeEventListener("storage", onChange);
    window.removeEventListener(LOCAL_EVENT, onChange);
  };
}

function readRawKey(key: string, fallback: string): string {
  try {
    return window.localStorage.getItem(key) ?? fallback;
  } catch {
    return fallback;
  }
}

function writeRawKey(key: string, value: string): void {
  try {
    window.localStorage.setItem(key, value);
    window.dispatchEvent(new Event(LOCAL_EVENT));
  } catch {
    // ignore storage quota / privacy block
  }
}

function safeParseArray<T>(raw: string): T[] {
  try {
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as T[]) : [];
  } catch {
    return [];
  }
}

const StoreContext = createContext<StoreContextValue | null>(null);

export function StoreProviders({
  initialUser,
  children,
}: {
  initialUser: ClientUser | null;
  children: React.ReactNode;
}) {
  const hydrated = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false
  );

  const rawCart = useSyncExternalStore(
    subscribeStorage,
    () => readRawKey(CART_KEY, EMPTY_RAW_CART),
    () => EMPTY_RAW_CART
  );

  const rawSaved = useSyncExternalStore(
    subscribeStorage,
    () => readRawKey(SAVED_KEY, EMPTY_RAW_SAVED),
    () => EMPTY_RAW_SAVED
  );

  const items = useMemo(() => safeParseArray<CartItemLocal>(rawCart), [rawCart]);
  const savedSlugs = useMemo(() => safeParseArray<string>(rawSaved), [rawSaved]);

  const [cartOpen, setCartOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const [user, setUser] = useState<ClientUser | null>(initialUser);

  const notify = useCallback((msg: string) => {
    setToast(msg);
  }, []);

  useEffect(() => {
    if (!toast) return;
    const id = window.setTimeout(() => setToast(null), 3200);
    return () => window.clearTimeout(id);
  }, [toast]);

  const addItem = useCallback(
    (incoming: Omit<CartItemLocal, "qty">, qty = 1, openDrawer = true) => {
      const safeQty = Math.max(1, Math.floor(qty));
      const prev = safeParseArray<CartItemLocal>(readRawKey(CART_KEY, EMPTY_RAW_CART));
      const idx = prev.findIndex((i) => i.variantId === incoming.variantId);
      const next =
        idx === -1
          ? [...prev, { ...incoming, qty: safeQty }]
          : prev.map((entry, i) =>
              i === idx
                ? { ...entry, ...incoming, qty: Math.min(50, entry.qty + safeQty) }
                : entry
            );
      writeRawKey(CART_KEY, JSON.stringify(next));
      notify(`Added ${incoming.productName} (${incoming.variantLabel})`);
      if (openDrawer) setCartOpen(true);
    },
    [notify]
  );

  const updateQty = useCallback((variantId: string, qty: number) => {
    const safe = Math.floor(qty);
    const prev = safeParseArray<CartItemLocal>(readRawKey(CART_KEY, EMPTY_RAW_CART));
    const next =
      safe <= 0
        ? prev.filter((i) => i.variantId !== variantId)
        : prev.map((i) =>
            i.variantId === variantId ? { ...i, qty: Math.min(50, safe) } : i
          );
    writeRawKey(CART_KEY, JSON.stringify(next));
  }, []);

  const removeItem = useCallback((variantId: string) => {
    const prev = safeParseArray<CartItemLocal>(readRawKey(CART_KEY, EMPTY_RAW_CART));
    writeRawKey(
      CART_KEY,
      JSON.stringify(prev.filter((i) => i.variantId !== variantId))
    );
  }, []);

  const clearCart = useCallback(() => {
    writeRawKey(CART_KEY, EMPTY_RAW_CART);
  }, []);

  const toggleSaved = useCallback(
    (slug: string) => {
      const prev = safeParseArray<string>(readRawKey(SAVED_KEY, EMPTY_RAW_SAVED));
      const exists = prev.includes(slug);
      const next = exists ? prev.filter((s) => s !== slug) : [...prev, slug];
      writeRawKey(SAVED_KEY, JSON.stringify(next));
      notify(exists ? "Removed from saved packs" : "Saved to packs list");
    },
    [notify]
  );

  const isSaved = useCallback(
    (slug: string) => savedSlugs.includes(slug),
    [savedSlugs]
  );

  const itemCount = useMemo(
    () => items.reduce((sum, item) => sum + item.qty, 0),
    [items]
  );

  const subtotalPaise = useMemo(
    () => items.reduce((sum, item) => sum + item.unitPricePaise * item.qty, 0),
    [items]
  );

  const value = useMemo<StoreContextValue>(
    () => ({
      items,
      itemCount,
      subtotalPaise,
      savedSlugs,
      cartOpen,
      setCartOpen,
      addItem,
      updateQty,
      removeItem,
      clearCart,
      toggleSaved,
      isSaved,
      toast,
      notify,
      user,
      setUser,
      hydrated,
    }),
    [
      items,
      itemCount,
      subtotalPaise,
      savedSlugs,
      cartOpen,
      addItem,
      updateQty,
      removeItem,
      clearCart,
      toggleSaved,
      isSaved,
      toast,
      notify,
      user,
      hydrated,
    ]
  );

  return (
    <StoreContext.Provider value={value}>
      {children}
      {toast ? (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-4 left-1/2 z-[90] -translate-x-1/2 border border-cyan-bright/40 bg-graphite px-4 py-2 text-base font-medium text-stone-bg shadow-lg"
        >
          {toast}
        </div>
      ) : null}
    </StoreContext.Provider>
  );
}

export function useStore(): StoreContextValue {
  const ctx = useContext(StoreContext);
  if (!ctx) {
    throw new Error("useStore must be used inside StoreProviders");
  }
  return ctx;
}
