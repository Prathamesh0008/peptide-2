import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const ROOT = process.cwd();
const BRAND_DIR = path.join(ROOT, "public", "brand");
const IMG_DIR = path.join(ROOT, "public", "images");

fs.mkdirSync(BRAND_DIR, { recursive: true });
fs.mkdirSync(IMG_DIR, { recursive: true });

// Original geometric brand mark (midnight graphite + crisp cyan)
const kovaMarkSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 180 40" width="180" height="40" fill="none">
  <rect x="2" y="4" width="32" height="32" rx="7" fill="#0F1115" stroke="#22D3EE" stroke-width="2"/>
  <path d="M12 12V28M12 20L24 12M16 17.5L24.5 28" stroke="#F1EFEA" stroke-width="2.4" stroke-linecap="square"/>
  <circle cx="26" cy="12" r="2.2" fill="#22D3EE"/>
  <text x="44" y="26" fill="currentColor" font-family="system-ui, -apple-system, sans-serif" font-size="18" font-weight="700" letter-spacing="0.14em">KOVA LAB</text>
</svg>`;

const faviconSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="64" height="64" fill="none">
  <rect width="64" height="64" rx="14" fill="#0F1115"/>
  <rect x="6" y="6" width="52" height="52" rx="10" stroke="#22D3EE" stroke-width="2.5"/>
  <path d="M21 18V46M21 32L42 18M28 27.5L43 46" stroke="#F1EFEA" stroke-width="4.5" stroke-linecap="square"/>
  <circle cx="44" cy="18" r="3.5" fill="#22D3EE"/>
</svg>`;

fs.writeFileSync(path.join(BRAND_DIR, "kova-mark.svg"), kovaMarkSvg, "utf8");
fs.writeFileSync(path.join(BRAND_DIR, "favicon.svg"), faviconSvg, "utf8");

function buildVialSvg(opts: {
  code: string;
  subtitle: string;
  accent: string;
  capColor: string;
  bgA: string;
  bgB: string;
  isBox?: boolean;
  isDark?: boolean;
}): string {
  const textLight = opts.isDark !== false;
  const labelFill = textLight ? "#141821" : "#FFFFFF";
  const labelInk = textLight ? "#F1EFEA" : "#111827";
  const mutedInk = textLight ? "#9CA3AF" : "#525866";

  if (opts.isBox) {
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 800" width="800" height="800">
      <defs>
        <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="${opts.bgA}"/>
          <stop offset="100%" stop-color="${opts.bgB}"/>
        </linearGradient>
        <radialGradient id="glow" cx="50%" cy="44%" r="48%">
          <stop offset="0%" stop-color="${opts.accent}" stop-opacity="0.22"/>
          <stop offset="100%" stop-color="${opts.accent}" stop-opacity="0"/>
        </radialGradient>
        <linearGradient id="front" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#1D222B"/>
          <stop offset="100%" stop-color="#0D1015"/>
        </linearGradient>
        <linearGradient id="side" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stop-color="#141820"/>
          <stop offset="100%" stop-color="#0A0C10"/>
        </linearGradient>
      </defs>
      <rect width="800" height="800" fill="url(#bg)"/>
      <rect width="800" height="800" fill="url(#glow)"/>
      <ellipse cx="400" cy="645" rx="220" ry="30" fill="#000000" opacity="0.45"/>
      <!-- Subtle architectural grid -->
      <line x1="90" y1="120" x2="710" y2="120" stroke="${opts.accent}" stroke-opacity="0.14" stroke-width="1"/>
      <line x1="90" y1="680" x2="710" y2="680" stroke="#F1EFEA" stroke-opacity="0.08" stroke-width="1"/>
      <!-- Protective carton isometric -->
      <polygon points="240,210 500,210 590,260 330,260" fill="#252B36" stroke="#364152" stroke-width="1.5"/>
      <polygon points="500,210 590,260 590,595 500,545" fill="url(#side)" stroke="#2A3240" stroke-width="1"/>
      <rect x="240" y="260" width="260" height="335" fill="url(#front)" stroke="#2E3746" stroke-width="1.5"/>
      <rect x="240" y="260" width="260" height="10" fill="${opts.accent}"/>
      <text x="272" y="320" fill="${opts.accent}" font-family="system-ui, sans-serif" font-size="14" font-weight="700" letter-spacing="3.5">KOVA LAB · DEMO</text>
      <text x="272" y="390" fill="#F1EFEA" font-family="system-ui, sans-serif" font-size="44" font-weight="700" letter-spacing="-0.5">${opts.code}</text>
      <text x="272" y="424" fill="#A6ADB8" font-family="system-ui, sans-serif" font-size="18">${opts.subtitle}</text>
      <line x1="272" y1="458" x2="468" y2="458" stroke="#343D4D" stroke-width="1.5"/>
      <text x="272" y="492" fill="#D5D9E0" font-family="monospace" font-size="13">SYNTHETIC PACK MOCKUP</text>
      <text x="272" y="518" fill="#7C8594" font-family="monospace" font-size="12">FOR RESEARCH DEMO ONLY</text>
      <rect x="272" y="544" width="66" height="22" rx="3" fill="${opts.accent}" fill-opacity="0.18" stroke="${opts.accent}" stroke-opacity="0.5"/>
      <text x="284" y="559" fill="${opts.accent}" font-family="monospace" font-size="11" font-weight="700">INR DEMO</text>
      <!-- Companion vial peek -->
      <rect x="520" y="445" width="76" height="150" rx="14" fill="#1C2430" fill-opacity="0.92" stroke="#64748B" stroke-width="1.5"/>
      <rect x="530" y="410" width="56" height="36" rx="5" fill="${opts.capColor}"/>
      <rect x="520" y="485" width="76" height="72" fill="#0F1115"/>
      <rect x="520" y="485" width="76" height="5" fill="${opts.accent}"/>
      <text x="534" y="520" fill="#F1EFEA" font-family="monospace" font-size="12" font-weight="700">${opts.code}</text>
    </svg>`;
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 800" width="800" height="800">
    <defs>
      <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="${opts.bgA}"/>
        <stop offset="100%" stop-color="${opts.bgB}"/>
      </linearGradient>
      <radialGradient id="halo" cx="50%" cy="46%" r="44%">
        <stop offset="0%" stop-color="${opts.accent}" stop-opacity="0.28"/>
        <stop offset="65%" stop-color="${opts.accent}" stop-opacity="0.06"/>
        <stop offset="100%" stop-color="${opts.accent}" stop-opacity="0"/>
      </radialGradient>
      <linearGradient id="glass" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stop-color="#4A5568" stop-opacity="0.88"/>
        <stop offset="18%" stop-color="#CBD5E1" stop-opacity="0.34"/>
        <stop offset="32%" stop-color="#F8FAFC" stop-opacity="0.52"/>
        <stop offset="60%" stop-color="#334155" stop-opacity="0.48"/>
        <stop offset="86%" stop-color="#94A3B8" stop-opacity="0.35"/>
        <stop offset="100%" stop-color="#1E293B" stop-opacity="0.85"/>
      </linearGradient>
      <linearGradient id="crimp" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stop-color="#64748B"/>
        <stop offset="30%" stop-color="#E2E8F0"/>
        <stop offset="58%" stop-color="#94A3B8"/>
        <stop offset="88%" stop-color="#475569"/>
        <stop offset="100%" stop-color="#334155"/>
      </linearGradient>
      <linearGradient id="floor" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.06"/>
        <stop offset="100%" stop-color="#000000" stop-opacity="0"/>
      </linearGradient>
    </defs>
    <rect width="800" height="800" fill="url(#bg)"/>
    <rect width="800" height="800" fill="url(#halo)"/>
    <!-- Subtle editorial frame marks -->
    <path d="M56 84V56H84M716 56H744V84M56 716V744H84M744 716V744H716" stroke="${textLight ? "#F1EFEA" : "#0F1115"}" stroke-opacity="0.16" stroke-width="1.5" fill="none"/>
    <text x="64" y="88" fill="${mutedInk}" font-family="monospace" font-size="13" letter-spacing="2">SPEC · ${opts.code}</text>
    <text x="736" y="88" text-anchor="end" fill="${opts.accent}" font-family="monospace" font-size="13" letter-spacing="2">DEMO</text>
    <!-- Ground plane + shadow -->
    <rect x="0" y="618" width="800" height="182" fill="url(#floor)"/>
    <ellipse cx="400" cy="642" rx="145" ry="22" fill="#000000" opacity="${textLight ? "0.52" : "0.18"}"/>
    <!-- Vial shoulder / neck / crimp / cap -->
    <rect x="330" y="160" width="140" height="44" rx="8" fill="${opts.capColor}"/>
    <rect x="330" y="188" width="140" height="16" fill="${opts.accent}"/>
    <rect x="322" y="204" width="156" height="42" rx="4" fill="url(#crimp)"/>
    <path d="M334 246 H466 V278 C466 300 508 310 508 340 V612 C508 632 492 642 470 642 H330 C308 642 292 632 292 612 V340 C292 310 334 300 334 278 Z" fill="url(#glass)" stroke="${textLight ? "#94A3B8" : "#64748B"}" stroke-opacity="0.45" stroke-width="1.5"/>
    <!-- Powder base inside vial (illustrative solid band) -->
    <path d="M300 578 H500 V608 C500 624 488 632 468 632 H332 C312 632 300 624 300 608 Z" fill="#F1EFEA" fill-opacity="0.72"/>
    <ellipse cx="400" cy="578" rx="100" ry="9" fill="#FFFFFF" fill-opacity="0.5"/>
    <!-- Main label wrap -->
    <rect x="292" y="366" width="216" height="196" fill="${labelFill}" stroke="${opts.accent}" stroke-opacity="0.45" stroke-width="1"/>
    <rect x="292" y="366" width="216" height="8" fill="${opts.accent}"/>
    <text x="316" y="404" fill="${opts.accent}" font-family="system-ui, sans-serif" font-size="13" font-weight="700" letter-spacing="2.8">KOVA LAB</text>
    <text x="484" y="404" text-anchor="end" fill="${mutedInk}" font-family="monospace" font-size="11">REF</text>
    <text x="316" y="458" fill="${labelInk}" font-family="system-ui, sans-serif" font-size="38" font-weight="700" letter-spacing="-0.5">${opts.code}</text>
    <text x="316" y="486" fill="${mutedInk}" font-family="system-ui, sans-serif" font-size="15">${opts.subtitle}</text>
    <line x1="316" y1="506" x2="484" y2="506" stroke="${textLight ? "#2E3543" : "#E5E7EB"}" stroke-width="1"/>
    <text x="316" y="532" fill="${mutedInk}" font-family="monospace" font-size="11">FICTIONAL DEMO PACK</text>
    <text x="316" y="548" fill="${mutedInk}" font-family="monospace" font-size="10">RESEARCH USE NOTICE</text>
    <!-- Glass specular highlights -->
    <rect x="314" y="330" width="14" height="270" rx="7" fill="#FFFFFF" opacity="0.22"/>
    <rect x="476" y="336" width="6" height="252" rx="3" fill="#FFFFFF" opacity="0.14"/>
    <text x="400" y="720" text-anchor="middle" fill="${mutedInk}" font-family="monospace" font-size="12" letter-spacing="2.5">ORIGINAL VECTOR RENDER · NOT A PHOTO</text>
  </svg>`;
}

const reportSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 800" width="800" height="800">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#141820"/>
      <stop offset="100%" stop-color="#0B0D11"/>
    </linearGradient>
  </defs>
  <rect width="800" height="800" fill="url(#bg)"/>
  <rect x="195" y="108" width="410" height="584" rx="10" fill="#F1EFEA" stroke="#22D3EE" stroke-opacity="0.4" stroke-width="2"/>
  <rect x="195" y="108" width="410" height="92" rx="10" fill="#0F1115"/>
  <rect x="195" y="182" width="410" height="18" fill="#0F1115"/>
  <text x="230" y="150" fill="#F1EFEA" font-family="system-ui, sans-serif" font-size="22" font-weight="700" letter-spacing="3">KOVA LAB</text>
  <text x="230" y="176" fill="#22D3EE" font-family="monospace" font-size="12" letter-spacing="2">SAMPLE BATCH RECORD PDF</text>
  <text x="230" y="252" fill="#111827" font-family="system-ui, sans-serif" font-size="18" font-weight="700">Lot Summary Placeholder</text>
  <rect x="230" y="276" width="340" height="1" fill="#D4CFC5"/>
  <rect x="230" y="298" width="120" height="12" rx="2" fill="#272D38"/>
  <rect x="420" y="298" width="150" height="12" rx="2" fill="#0891B2"/>
  <rect x="230" y="330" width="150" height="10" rx="2" fill="#8B929E"/>
  <rect x="420" y="330" width="120" height="10" rx="2" fill="#C7C1B5"/>
  <rect x="230" y="360" width="136" height="10" rx="2" fill="#8B929E"/>
  <rect x="420" y="360" width="144" height="10" rx="2" fill="#C7C1B5"/>
  <rect x="230" y="390" width="160" height="10" rx="2" fill="#8B929E"/>
  <rect x="420" y="390" width="100" height="10" rx="2" fill="#C7C1B5"/>
  <!-- Schematic trace box -->
  <rect x="230" y="438" width="340" height="150" rx="6" fill="#E6E2DA" stroke="#CBC4B8"/>
  <polyline points="250,556 330,556 355,552 380,470 404,552 440,556 550,556" fill="none" stroke="#0891B2" stroke-width="3.5" stroke-linejoin="round"/>
  <text x="248" y="466" fill="#525866" font-family="monospace" font-size="11">SCHEMATIC DEMO TRACE</text>
  <!-- Watermark -->
  <g transform="rotate(-26 400 420)">
    <text x="400" y="430" text-anchor="middle" fill="#B91C1C" fill-opacity="0.22" font-family="system-ui, sans-serif" font-size="40" font-weight="800" letter-spacing="4">SAMPLE ONLY</text>
  </g>
  <rect x="230" y="616" width="140" height="34" rx="6" fill="#0F1115"/>
  <text x="300" y="638" text-anchor="middle" fill="#22D3EE" font-family="monospace" font-size="12" font-weight="700">PDF · WATERMARK</text>
</svg>`;

const assets: Array<{ file: string; svg: string }> = [
  {
    file: "hero-pack.webp",
    svg: buildVialSvg({
      code: "KV-101",
      subtitle: "Reference Pack · Demo",
      accent: "#22D3EE",
      capColor: "#111827",
      bgA: "#161B24",
      bgB: "#0B0D11",
      isDark: true,
    }),
  },
  {
    file: "step-lot.webp",
    svg: buildVialSvg({
      code: "LOT-2601",
      subtitle: "SKU → Batch Link",
      accent: "#22D3EE",
      capColor: "#1F2937",
      bgA: "#1B2029",
      bgB: "#0E1117",
      isDark: true,
    }),
  },
  { file: "step-report.webp", svg: reportSvg },
  {
    file: "step-dispatch.webp",
    svg: buildVialSvg({
      code: "KVL-BOX",
      subtitle: "Simulated Dispatch Pack",
      accent: "#22D3EE",
      capColor: "#0F172A",
      bgA: "#181C24",
      bgB: "#0C0F14",
      isBox: true,
      isDark: true,
    }),
  },
  {
    file: "prod-kv-101.webp",
    svg: buildVialSvg({
      code: "KV-101",
      subtitle: "Linear Fragment",
      accent: "#22D3EE",
      capColor: "#0F172A",
      bgA: "#181D26",
      bgB: "#0E1116",
    }),
  },
  {
    file: "prod-kv-102.webp",
    svg: buildVialSvg({
      code: "KV-102",
      subtitle: "Control Sequence",
      accent: "#38BDF8",
      capColor: "#1E293B",
      bgA: "#191E26",
      bgB: "#0F131A",
    }),
  },
  {
    file: "prod-kv-103.webp",
    svg: buildVialSvg({
      code: "KV-103",
      subtitle: "Cyclic Marker",
      accent: "#06B6D4",
      capColor: "#0F1115",
      bgA: "#E9E5DC",
      bgB: "#D7D1C5",
      isDark: false,
    }),
  },
  {
    file: "prod-kv-104.webp",
    svg: buildVialSvg({
      code: "KV-104",
      subtitle: "Terminal Tag",
      accent: "#0891B2",
      capColor: "#27303F",
      bgA: "#EFECE6",
      bgB: "#DED8CE",
      isDark: false,
    }),
  },
  {
    file: "prod-kv-201.webp",
    svg: buildVialSvg({
      code: "KV-201",
      subtitle: "Assay Matrix",
      accent: "#2DD4BF",
      capColor: "#111827",
      bgA: "#131920",
      bgB: "#0B0E12",
    }),
  },
  {
    file: "prod-kv-202.webp",
    svg: buildVialSvg({
      code: "KV-202",
      subtitle: "Gradient Std",
      accent: "#22D3EE",
      capColor: "#1E293B",
      bgA: "#ECE8DF",
      bgB: "#DCD6CA",
      isDark: false,
    }),
  },
  {
    file: "prod-kv-203.webp",
    svg: buildVialSvg({
      code: "KV-203",
      subtitle: "Baseline Ref (OOS)",
      accent: "#F59E0B",
      capColor: "#3F2B13",
      bgA: "#1D1B18",
      bgB: "#100F0D",
    }),
  },
  {
    file: "prod-kv-204.webp",
    svg: buildVialSvg({
      code: "KV-204",
      subtitle: "Pending Lot Doc",
      accent: "#94A3B8",
      capColor: "#334155",
      bgA: "#1A1E24",
      bgB: "#0F1216",
    }),
  },
  {
    file: "prod-kv-301.webp",
    svg: buildVialSvg({
      code: "KV-301",
      subtitle: "Tri-Pack Kit",
      accent: "#22D3EE",
      capColor: "#0F172A",
      bgA: "#171C24",
      bgB: "#0B0E13",
      isBox: true,
    }),
  },
  {
    file: "prod-kv-302.webp",
    svg: buildVialSvg({
      code: "KV-302",
      subtitle: "Quad Bench Set",
      accent: "#38BDF8",
      capColor: "#1E293B",
      bgA: "#151A22",
      bgB: "#0A0D12",
      isBox: true,
    }),
  },
  {
    file: "prod-kv-303.webp",
    svg: buildVialSvg({
      code: "KV-303",
      subtitle: "Archive Tray",
      accent: "#0891B2",
      capColor: "#111827",
      bgA: "#EDE9E1",
      bgB: "#DAD3C7",
      isBox: true,
      isDark: false,
    }),
  },
  {
    file: "prod-kv-401.webp",
    svg: buildVialSvg({
      code: "KV-401",
      subtitle: "Storage Case",
      accent: "#22D3EE",
      capColor: "#27272A",
      bgA: "#1A1B1E",
      bgB: "#0D0E10",
      isBox: true,
    }),
  },
  {
    file: "prod-kv-402.webp",
    svg: buildVialSvg({
      code: "KV-402",
      subtitle: "Lot Label Ledger",
      accent: "#06B6D4",
      capColor: "#0F172A",
      bgA: "#EFECE5",
      bgB: "#DFDAD0",
      isBox: true,
      isDark: false,
    }),
  },
  {
    file: "prod-kv-403.webp",
    svg: buildVialSvg({
      code: "KV-403",
      subtitle: "Transit Sleeve",
      accent: "#2DD4BF",
      capColor: "#18181B",
      bgA: "#191E24",
      bgB: "#0D1014",
      isBox: true,
    }),
  },
];

async function main() {
  for (const item of assets) {
    const outPath = path.join(IMG_DIR, item.file);
    await sharp(Buffer.from(item.svg))
      .resize(800, 800)
      .webp({ quality: 88 })
      .toFile(outPath);
  }
  console.log(`Generated ${assets.length} WebP images and brand SVGs for Kova Lab.`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
