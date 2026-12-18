import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, "..");
const assetsDir = path.join(rootDir, "assets");
const previewDir = path.join(rootDir, "preview");

// Clean only generated .svg files so user assets like avatar.jpg are preserved
fs.mkdirSync(assetsDir, { recursive: true });
for (const file of fs.readdirSync(assetsDir)) {
  if (file.endsWith(".svg")) {
    fs.unlinkSync(path.join(assetsDir, file));
  }
}
fs.mkdirSync(previewDir, { recursive: true });

const config = JSON.parse(
  fs.readFileSync(path.join(rootDir, "profile.config.json"), "utf8")
);

const FONT_SANS =
  "'Segoe UI', -apple-system, BlinkMacSystemFont, 'PingFang SC', 'Microsoft YaHei', 'Hiragino Sans GB', sans-serif";
const FONT_MONO =
  "'Cascadia Code', 'JetBrains Mono', 'SFMono-Regular', Consolas, 'Liberation Mono', Menlo, monospace";

const THEMES = {
  dark: {
    name: "dark",
    cardTop: "#131a24",
    cardBottom: "#0e131b",
    cardBorder: "#243042",
    cardBorderStrong: "#2f3f56",
    innerBg: "#161f2c",
    innerBorder: "#253347",
    chipBg: "#17202e",
    chipBorder: "#273549",
    divider: "#1f2a3a",
    dotGrid: "#334155",
    dotGridOpacity: "0.28",
    textPrimary: "#f1f5f9",
    textSecondary: "#94a3b8",
    textMuted: "#64748b",
    sheen: "rgba(255,255,255,0.13)",
    glowAmber: "#f59e0b",
    glowAmberOpacity: "0.14",
    glowCyan: "#38bdf8",
    glowCyanOpacity: "0.12",
    accent: {
      amber: "#fbbf24",
      amberSoft: "rgba(251,191,36,0.14)",
      amberBorder: "rgba(251,191,36,0.30)",
      cyan: "#38bdf8",
      cyanSoft: "rgba(56,189,248,0.14)",
      cyanBorder: "rgba(56,189,248,0.28)",
      emerald: "#34d399",
      emeraldSoft: "rgba(52,211,153,0.14)",
      emeraldBorder: "rgba(52,211,153,0.30)",
      violet: "#a78bfa",
      violetSoft: "rgba(167,139,250,0.14)",
      violetBorder: "rgba(167,139,250,0.30)",
      rose: "#fb7185",
    },
    code: {
      keyword: "#c084fc",
      ident: "#38bdf8",
      prop: "#93c5fd",
      str: "#fbbf24",
      punct: "#64748b",
      comment: "#52627a",
      lineNum: "#475569",
    },
    trackBg: "#1c2636",
    shadowOpacity: "0",
    snakeEmpty: "#161d27",
    snakeL1: "#0e4429",
    snakeL2: "#006d32",
    snakeL3: "#26a641",
    snakeL4: "#39d353",
    snakeHead: "#fbbf24",
    snakeBody: "#f59e0b",
  },
  light: {
    name: "light",
    cardTop: "#ffffff",
    cardBottom: "#f8fafc",
    cardBorder: "#dce4ef",
    cardBorderStrong: "#cbd5e1",
    innerBg: "#f1f5f9",
    innerBorder: "#e2e8f0",
    chipBg: "#f8fafc",
    chipBorder: "#dbe4f0",
    divider: "#e5ecf5",
    dotGrid: "#94a3b8",
    dotGridOpacity: "0.26",
    textPrimary: "#0f172a",
    textSecondary: "#475569",
    textMuted: "#64748b",
    sheen: "rgba(255,255,255,0.95)",
    glowAmber: "#f59e0b",
    glowAmberOpacity: "0.10",
    glowCyan: "#0ea5e9",
    glowCyanOpacity: "0.09",
    accent: {
      amber: "#d97706",
      amberSoft: "rgba(217,119,6,0.10)",
      amberBorder: "rgba(217,119,6,0.24)",
      cyan: "#0284c7",
      cyanSoft: "rgba(2,132,199,0.10)",
      cyanBorder: "rgba(2,132,199,0.22)",
      emerald: "#059669",
      emeraldSoft: "rgba(5,150,105,0.10)",
      emeraldBorder: "rgba(5,150,105,0.24)",
      violet: "#7c3aed",
      violetSoft: "rgba(124,58,237,0.10)",
      violetBorder: "rgba(124,58,237,0.24)",
      rose: "#e11d48",
    },
    code: {
      keyword: "#7c3aed",
      ident: "#0284c7",
      prop: "#0f766e",
      str: "#b45309",
      punct: "#64748b",
      comment: "#94a3b8",
      lineNum: "#94a3b8",
    },
    trackBg: "#e2e8f0",
    shadowOpacity: "0.06",
    snakeEmpty: "#eef2f7",
    snakeL1: "#9be9a8",
    snakeL2: "#40c463",
    snakeL3: "#30a14e",
    snakeL4: "#216e39",
    snakeHead: "#d97706",
    snakeBody: "#f59e0b",
  },
};

function esc(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function cardShadowDef(t) {
  return `<filter id="cardShadow" x="-3%" y="-5%" width="106%" height="114%">
      <feDropShadow dx="0" dy="2" stdDeviation="2.5" flood-color="#0f172a" flood-opacity="${t.shadowOpacity}"/>
    </filter>`;
}

function shadowAttr(t) {
  return t.name === "light" ? ' filter="url(#cardShadow)"' : "";
}

// ============================================================================
// CARD 1A: HERO IDENTITY (408 x 276)
// Pairs 2-up with Card 1B on Desktop; scales ~0.84x cleanly full-width on Mobile
// ============================================================================
function renderCardHero(t) {
  const shortTags = [
    { label: "Frontend", color: t.accent.cyan, w: 84 },
    { label: "Backend", color: t.accent.emerald, w: 78 },
    { label: "System", color: t.accent.amber, w: 74 },
    { label: "AI & Dev", color: t.accent.violet, w: 86 },
  ];

  let chipX = 24;
  const chipsSvg = shortTags
    .map((chip) => {
      const x = chipX;
      chipX += chip.w + 8;
      return `
  <g transform="translate(${x}, 224)">
    <rect width="${chip.w}" height="27" rx="8.5" fill="${t.chipBg}" stroke="${t.chipBorder}" stroke-width="1"/>
    <circle cx="12" cy="13.5" r="3" fill="${chip.color}"/>
    <text x="21" y="17.5" font-family="${FONT_MONO}" font-size="11" font-weight="500" fill="${t.textSecondary}">${esc(chip.label)}</text>
  </g>`;
    })
    .join("");

  return `<svg xmlns="http://www.w3.org/2000/svg" width="408" height="276" viewBox="0 0 408 276" fill="none">
  <defs>
    <linearGradient id="cardGrad" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="${t.cardTop}"/>
      <stop offset="100%" stop-color="${t.cardBottom}"/>
    </linearGradient>
    <linearGradient id="nameGrad" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="${t.accent.amber}"/>
      <stop offset="55%" stop-color="${t.accent.cyan}"/>
      <stop offset="100%" stop-color="${t.accent.emerald}"/>
    </linearGradient>
    <linearGradient id="accentBarGrad" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="${t.accent.amber}"/>
      <stop offset="100%" stop-color="${t.accent.cyan}"/>
    </linearGradient>
    <linearGradient id="sheenGrad" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="${t.sheen}" stop-opacity="0"/>
      <stop offset="50%" stop-color="${t.sheen}" stop-opacity="1"/>
      <stop offset="100%" stop-color="${t.sheen}" stop-opacity="0"/>
    </linearGradient>
    <radialGradient id="amberOrb" cx="0.5" cy="0.5" r="0.5">
      <stop offset="0%" stop-color="${t.glowAmber}" stop-opacity="${t.glowAmberOpacity}"/>
      <stop offset="100%" stop-color="${t.glowAmber}" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="cyanOrb" cx="0.5" cy="0.5" r="0.5">
      <stop offset="0%" stop-color="${t.glowCyan}" stop-opacity="${t.glowCyanOpacity}"/>
      <stop offset="100%" stop-color="${t.glowCyan}" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="dotFade" cx="0.88" cy="0.18" r="0.68">
      <stop offset="0%" stop-color="#ffffff" stop-opacity="1"/>
      <stop offset="100%" stop-color="#ffffff" stop-opacity="0"/>
    </radialGradient>
    <mask id="dotMask">
      <rect x="4" y="4" width="400" height="268" fill="url(#dotFade)"/>
    </mask>
    <pattern id="dotPattern" width="16" height="16" patternUnits="userSpaceOnUse">
      <circle cx="2" cy="2" r="1.1" fill="${t.dotGrid}" fill-opacity="${t.dotGridOpacity}"/>
    </pattern>
    <clipPath id="cardClip">
      <rect x="4" y="4" width="400" height="268" rx="20"/>
    </clipPath>
    <clipPath id="quoteClip">
      <rect x="24" y="148" width="360" height="60" rx="12"/>
    </clipPath>
    ${cardShadowDef(t)}
  </defs>

  <style>
    @keyframes pulseRing {
      0% { transform: scale(0.85); opacity: 0.75; }
      70% { transform: scale(2.1); opacity: 0; }
      100% { transform: scale(2.1); opacity: 0; }
    }
    .pulse-ring {
      transform-box: fill-box;
      transform-origin: center;
      animation: pulseRing 2.6s cubic-bezier(0.2, 0.7, 0.2, 1) infinite;
    }
  </style>

  <g${shadowAttr(t)}>
    <rect x="4" y="4" width="400" height="268" rx="20" fill="url(#cardGrad)" stroke="${t.cardBorderStrong}" stroke-width="1"/>
  </g>
  <g clip-path="url(#cardClip)">
    <rect x="4" y="4" width="400" height="268" fill="url(#dotPattern)" mask="url(#dotMask)"/>
    <circle cx="370" cy="36" r="145" fill="url(#cyanOrb)"/>
    <circle cx="52" cy="256" r="140" fill="url(#amberOrb)"/>
    <rect x="36" y="4.5" width="336" height="1" fill="url(#sheenGrad)"/>
  </g>

  <!-- Status Pill & Tag -->
  <g transform="translate(24, 24)">
    <rect width="218" height="26" rx="13" fill="${t.accent.emeraldSoft}" stroke="${t.accent.emeraldBorder}" stroke-width="1"/>
    <circle cx="15" cy="13" r="3.8" fill="${t.accent.emerald}" class="pulse-ring"/>
    <circle cx="15" cy="13" r="3.2" fill="${t.accent.emerald}"/>
    <text x="27" y="16.8" font-family="${FONT_MONO}" font-size="10.2" font-weight="600" letter-spacing="0.6" fill="${t.accent.emerald}">ONLINE · FULL-STACK DEV</text>
  </g>
  <text x="384" y="41" text-anchor="end" font-family="${FONT_MONO}" font-size="10.2" fill="${t.textMuted}">// CODE &amp; COFFEE</text>

  <!-- Main Heading -->
  <text x="24" y="96" font-family="${FONT_SANS}" font-size="30" font-weight="800" letter-spacing="-0.4" fill="${t.textPrimary}">
    你好，我是 <tspan fill="url(#nameGrad)">${esc(config.nickname)}</tspan>
  </text>
  <text x="24" y="125" font-family="${FONT_SANS}" font-size="13" font-weight="500" fill="${t.textSecondary}">
    Hi, I'm ${esc(config.englishAlias)} · <tspan font-weight="700" fill="${t.textPrimary}">${esc(config.titleZh)}</tspan>
  </text>

  <!-- Slogan Callout Box -->
  <g clip-path="url(#quoteClip)">
    <rect x="24" y="148" width="360" height="60" rx="12" fill="${t.innerBg}"/>
    <rect x="24" y="148" width="4" height="60" fill="url(#accentBarGrad)"/>
  </g>
  <rect x="24" y="148" width="360" height="60" rx="12" fill="none" stroke="${t.innerBorder}" stroke-width="1"/>
  <text x="40" y="173" font-family="${FONT_SANS}" font-size="14.5" font-weight="600" fill="${t.textPrimary}">“${esc(config.sloganZh)}”</text>
  <text x="40" y="195" font-family="${FONT_MONO}" font-size="11.2" fill="${t.textMuted}">${esc(config.sloganEn)}</text>

  <!-- Bottom capability chips -->
  ${chipsSvg}
</svg>
`;
}

// ============================================================================
// CARD 1B: COFFEE & DEV TELEMETRY (408 x 276)
// ============================================================================
function renderCardTelemetry(t) {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="408" height="276" viewBox="0 0 408 276" fill="none">
  <defs>
    <linearGradient id="cardGrad" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="${t.cardTop}"/>
      <stop offset="100%" stop-color="${t.cardBottom}"/>
    </linearGradient>
    <linearGradient id="barAmber" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="${t.accent.amber}"/>
      <stop offset="100%" stop-color="${t.accent.cyan}"/>
    </linearGradient>
    <linearGradient id="barEmerald" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="${t.accent.emerald}"/>
      <stop offset="100%" stop-color="${t.accent.cyan}"/>
    </linearGradient>
    <linearGradient id="sheenGrad" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="${t.sheen}" stop-opacity="0"/>
      <stop offset="50%" stop-color="${t.sheen}" stop-opacity="1"/>
      <stop offset="100%" stop-color="${t.sheen}" stop-opacity="0"/>
    </linearGradient>
    <radialGradient id="amberOrb" cx="0.5" cy="0.5" r="0.5">
      <stop offset="0%" stop-color="${t.glowAmber}" stop-opacity="${t.glowAmberOpacity}"/>
      <stop offset="100%" stop-color="${t.glowAmber}" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="cyanOrb" cx="0.5" cy="0.5" r="0.5">
      <stop offset="0%" stop-color="${t.glowCyan}" stop-opacity="${t.glowCyanOpacity}"/>
      <stop offset="100%" stop-color="${t.glowCyan}" stop-opacity="0"/>
    </radialGradient>
    <clipPath id="cardClip">
      <rect x="4" y="4" width="400" height="268" rx="20"/>
    </clipPath>
    ${cardShadowDef(t)}
  </defs>

  <style>
    @keyframes steamRise {
      0% { transform: translateY(5px); opacity: 0; }
      35% { opacity: 0.88; }
      85% { opacity: 0.35; }
      100% { transform: translateY(-9px); opacity: 0; }
    }
    @keyframes barBreath {
      0%, 100% { opacity: 0.88; }
      50% { opacity: 1; }
    }
    .steam-1 { animation: steamRise 2.4s ease-in-out infinite; }
    .steam-2 { animation: steamRise 2.4s ease-in-out 0.65s infinite; }
    .steam-3 { animation: steamRise 2.4s ease-in-out 1.3s infinite; }
    .bar-glow { animation: barBreath 3s ease-in-out infinite; }
  </style>

  <g${shadowAttr(t)}>
    <rect x="4" y="4" width="400" height="268" rx="20" fill="url(#cardGrad)" stroke="${t.cardBorder}" stroke-width="1"/>
  </g>
  <g clip-path="url(#cardClip)">
    <circle cx="366" cy="40" r="130" fill="url(#amberOrb)"/>
    <circle cx="54" cy="240" r="120" fill="url(#cyanOrb)"/>
    <rect x="36" y="4.5" width="336" height="1" fill="url(#sheenGrad)"/>
  </g>

  <!-- Card Header -->
  <text x="24" y="34" font-family="${FONT_MONO}" font-size="11.5" font-weight="700" letter-spacing="1.1" fill="${t.textMuted}">DAILY TELEMETRY</text>
  <text x="150" y="34" font-family="${FONT_SANS}" font-size="11.5" fill="${t.textMuted}">· 实时状态</text>
  <g transform="translate(330, 19)">
    <rect width="54" height="22" rx="11" fill="${t.accent.amberSoft}" stroke="${t.accent.amberBorder}" stroke-width="1"/>
    <circle cx="13" cy="11" r="2.8" fill="${t.accent.amber}"/>
    <text x="22" y="14.5" font-family="${FONT_MONO}" font-size="9.5" font-weight="700" fill="${t.accent.amber}">LIVE</text>
  </g>
  <line x1="24" y1="50" x2="384" y2="50" stroke="${t.divider}" stroke-width="1"/>

  <!-- Coffee Icon Bay + Aligned KPIs -->
  <g transform="translate(24, 64)">
    <rect width="92" height="86" rx="16" fill="${t.innerBg}" stroke="${t.innerBorder}" stroke-width="1"/>
    <path class="steam-1" d="M35 28 C33 23, 37 19, 35 14" stroke="${t.accent.amber}" stroke-width="2.1" stroke-linecap="round" fill="none"/>
    <path class="steam-2" d="M44 26 C42 20, 46 16, 44 11" stroke="${t.accent.amber}" stroke-width="2.1" stroke-linecap="round" fill="none"/>
    <path class="steam-3" d="M53 28 C51 23, 55 19, 53 14" stroke="${t.accent.cyan}" stroke-width="2.1" stroke-linecap="round" fill="none"/>
    <path d="M26 36 H60 V54 C60 62 53 67 43 67 C33 67 26 62 26 54 Z" fill="${t.accent.amberSoft}" stroke="${t.accent.amber}" stroke-width="2.1" stroke-linejoin="round"/>
    <path d="M60 40 H65.5 C69.2 40 72 42.6 72 46.2 C72 49.8 69.2 52.4 65.5 52.4 H60" stroke="${t.accent.amber}" stroke-width="2.1" stroke-linecap="round" fill="none"/>
    <line x1="23" y1="72" x2="63" y2="72" stroke="${t.textMuted}" stroke-width="2.1" stroke-linecap="round"/>
  </g>

  <g transform="translate(128, 64)">
    <rect width="256" height="39" rx="11" fill="${t.innerBg}" stroke="${t.innerBorder}" stroke-width="1"/>
    <text x="34" y="25" text-anchor="middle" font-family="${FONT_MONO}" font-size="17" font-weight="800" fill="${t.accent.amber}">99%</text>
    <line x1="66" y1="10" x2="66" y2="29" stroke="${t.divider}" stroke-width="1"/>
    <text x="78" y="18" font-family="${FONT_MONO}" font-size="10.5" font-weight="700" fill="${t.textPrimary}">CAFFEINE LEVEL</text>
    <text x="78" y="31.5" font-family="${FONT_SANS}" font-size="10.2" fill="${t.textSecondary}">咖啡驱动浓度 · 满格续航</text>
  </g>

  <g transform="translate(128, 111)">
    <rect width="256" height="39" rx="11" fill="${t.innerBg}" stroke="${t.innerBorder}" stroke-width="1"/>
    <text x="34" y="26.5" text-anchor="middle" font-family="${FONT_MONO}" font-size="21" font-weight="800" fill="${t.accent.cyan}">∞</text>
    <line x1="66" y1="10" x2="66" y2="29" stroke="${t.divider}" stroke-width="1"/>
    <text x="78" y="18" font-family="${FONT_MONO}" font-size="10.5" font-weight="700" fill="${t.textPrimary}">FULL-STACK MODE</text>
    <text x="78" y="31.5" font-family="${FONT_SANS}" font-size="10.2" fill="${t.textSecondary}">全链路技能树 · 已全解锁</text>
  </g>

  <!-- Telemetry Bars -->
  <g transform="translate(24, 168)">
    <text x="0" y="11" font-family="${FONT_SANS}" font-size="11.5" font-weight="500" fill="${t.textSecondary}">Brain Fuel · 大脑主频</text>
    <text x="360" y="11" text-anchor="end" font-family="${FONT_MONO}" font-size="10.8" font-weight="700" fill="${t.accent.amber}">ESPRESSO MAX</text>
    <rect x="0" y="19" width="360" height="7" rx="3.5" fill="${t.trackBg}"/>
    <rect class="bar-glow" x="0" y="19" width="334" height="7" rx="3.5" fill="url(#barAmber)"/>
  </g>

  <g transform="translate(24, 207)">
    <text x="0" y="11" font-family="${FONT_SANS}" font-size="11.5" font-weight="500" fill="${t.textSecondary}">Bug → Feature · 转化率</text>
    <text x="360" y="11" text-anchor="end" font-family="${FONT_MONO}" font-size="10.8" font-weight="700" fill="${t.accent.emerald}">100%</text>
    <rect x="0" y="19" width="360" height="7" rx="3.5" fill="${t.trackBg}"/>
    <rect class="bar-glow" x="0" y="19" width="360" height="7" rx="3.5" fill="url(#barEmerald)"/>
  </g>

  <!-- Bottom mini terminal line -->
  <text x="24" y="255" font-family="${FONT_MONO}" font-size="11" fill="${t.textMuted}">
    <tspan fill="${t.accent.emerald}" font-weight="700">$</tspan> brew coffee &amp;&amp; git push --ship
  </text>
</svg>
`;
}

// ============================================================================
// CARD 2A: LIVE CODE PROFILE (408 x 226)
// ============================================================================
function renderCardCode(t) {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="408" height="226" viewBox="0 0 408 226" fill="none">
  <defs>
    <linearGradient id="cardGrad" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="${t.cardTop}"/>
      <stop offset="100%" stop-color="${t.cardBottom}"/>
    </linearGradient>
    <linearGradient id="sheenGrad" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="${t.sheen}" stop-opacity="0"/>
      <stop offset="50%" stop-color="${t.sheen}" stop-opacity="1"/>
      <stop offset="100%" stop-color="${t.sheen}" stop-opacity="0"/>
    </linearGradient>
    ${cardShadowDef(t)}
  </defs>

  <style>
    @keyframes cursorBlink {
      0%, 49% { opacity: 1; }
      50%, 100% { opacity: 0; }
    }
    .blink-cursor { animation: cursorBlink 1.1s steps(1, end) infinite; }
  </style>

  <g${shadowAttr(t)}>
    <rect x="4" y="4" width="400" height="218" rx="20" fill="url(#cardGrad)" stroke="${t.cardBorder}" stroke-width="1"/>
  </g>
  <rect x="36" y="4.5" width="336" height="1" fill="url(#sheenGrad)"/>

  <!-- Mini Editor Chrome -->
  <circle cx="24" cy="25" r="4.5" fill="${t.accent.rose}" fill-opacity="0.82"/>
  <circle cx="40" cy="25" r="4.5" fill="${t.accent.amber}" fill-opacity="0.82"/>
  <circle cx="56" cy="25" r="4.5" fill="${t.accent.emerald}" fill-opacity="0.82"/>
  <text x="74" y="29" font-family="${FONT_MONO}" font-size="11.5" font-weight="600" fill="${t.textSecondary}">developer.ts</text>
  <g transform="translate(348, 14)">
    <rect width="38" height="21" rx="6" fill="${t.accent.cyanSoft}" stroke="${t.accent.cyanBorder}" stroke-width="1"/>
    <text x="19" y="14.5" text-anchor="middle" font-family="${FONT_MONO}" font-size="10" font-weight="700" fill="${t.accent.cyan}">TS</text>
  </g>
  <line x1="4" y1="45" x2="404" y2="45" stroke="${t.divider}" stroke-width="1"/>

  <!-- Clean 2-space indented syntax-highlighted code -->
  <g font-family="${FONT_MONO}" font-size="11.6">
    <text x="22" y="72" fill="${t.code.lineNum}">01</text>
    <text x="48" y="72">
      <tspan fill="${t.code.keyword}">const</tspan><tspan fill="${t.textPrimary}"> </tspan><tspan fill="${t.code.ident}" font-weight="600">dev</tspan><tspan fill="${t.code.punct}"> = {</tspan>
    </text>

    <text x="22" y="97" fill="${t.code.lineNum}">02</text>
    <text x="64" y="97">
      <tspan fill="${t.code.prop}">alias</tspan><tspan fill="${t.code.punct}">: </tspan><tspan fill="${t.code.str}">"${esc(config.nickname)}"</tspan><tspan fill="${t.code.punct}">,</tspan>
    </text>

    <text x="22" y="122" fill="${t.code.lineNum}">03</text>
    <text x="64" y="122">
      <tspan fill="${t.code.prop}">role</tspan><tspan fill="${t.code.punct}">: </tspan><tspan fill="${t.code.str}">"${esc(config.titleZh)}"</tspan><tspan fill="${t.code.punct}">,</tspan>
    </text>

    <text x="22" y="147" fill="${t.code.lineNum}">04</text>
    <text x="64" y="147">
      <tspan fill="${t.code.prop}">fuel</tspan><tspan fill="${t.code.punct}">: [</tspan><tspan fill="${t.code.str}">"Coffee"</tspan><tspan fill="${t.code.punct}">, </tspan><tspan fill="${t.code.str}">"Curiosity"</tspan><tspan fill="${t.code.punct}">],</tspan>
    </text>

    <text x="22" y="172" fill="${t.code.lineNum}">05</text>
    <text x="64" y="172">
      <tspan fill="${t.code.prop}">motto</tspan><tspan fill="${t.code.punct}">: </tspan><tspan fill="${t.code.str}">"${esc(config.sloganZh)}"</tspan><tspan fill="${t.code.punct}">,</tspan>
    </text>

    <text x="22" y="197" fill="${t.code.lineNum}">06</text>
    <text x="48" y="197">
      <tspan fill="${t.code.punct}">};</tspan>
    </text>
    <rect class="blink-cursor" x="67" y="185" width="7" height="14" rx="1.5" fill="${t.accent.amber}"/>
  </g>
</svg>
`;
}

// ============================================================================
// CARD 2B: PHILOSOPHY (408 x 226)
// ============================================================================
function renderCardPhilosophy(t) {
  const rows = config.philosophy
    .map((item, idx) => {
      const y = 60 + idx * 52;
      const colors = [t.accent.cyan, t.accent.amber, t.accent.emerald];
      const softs = [t.accent.cyanSoft, t.accent.amberSoft, t.accent.emeraldSoft];
      const borders = [
        t.accent.cyanBorder,
        t.accent.amberBorder,
        t.accent.emeraldBorder,
      ];
      const c = colors[idx % colors.length];
      const bg = softs[idx % softs.length];
      const bd = borders[idx % borders.length];
      return `
  <g transform="translate(24, ${y})">
    <rect width="32" height="26" rx="8" fill="${bg}" stroke="${bd}" stroke-width="1"/>
    <text x="16" y="17" text-anchor="middle" font-family="${FONT_MONO}" font-size="11" font-weight="700" fill="${c}">${esc(item.num)}</text>
    <text x="44" y="13" font-family="${FONT_SANS}" font-size="13.5" font-weight="700" fill="${t.textPrimary}">${esc(item.title)}</text>
    <text x="44" y="32" font-family="${FONT_SANS}" font-size="11.8" fill="${t.textSecondary}">${esc(item.desc)}</text>
  </g>`;
    })
    .join("");

  return `<svg xmlns="http://www.w3.org/2000/svg" width="408" height="226" viewBox="0 0 408 226" fill="none">
  <defs>
    <linearGradient id="cardGrad" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="${t.cardTop}"/>
      <stop offset="100%" stop-color="${t.cardBottom}"/>
    </linearGradient>
    <linearGradient id="sheenGrad" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="${t.sheen}" stop-opacity="0"/>
      <stop offset="50%" stop-color="${t.sheen}" stop-opacity="1"/>
      <stop offset="100%" stop-color="${t.sheen}" stop-opacity="0"/>
    </linearGradient>
    ${cardShadowDef(t)}
  </defs>

  <g${shadowAttr(t)}>
    <rect x="4" y="4" width="400" height="218" rx="20" fill="url(#cardGrad)" stroke="${t.cardBorder}" stroke-width="1"/>
  </g>
  <rect x="36" y="4.5" width="336" height="1" fill="url(#sheenGrad)"/>

  <text x="24" y="35" font-family="${FONT_MONO}" font-size="11.5" font-weight="700" letter-spacing="1.1" fill="${t.accent.amber}">PHILOSOPHY</text>
  <text x="114" y="35" font-family="${FONT_SANS}" font-size="11.8" fill="${t.textMuted}">· 开发信条</text>
  <line x1="24" y1="48" x2="384" y2="48" stroke="${t.divider}" stroke-width="1"/>
  ${rows}
</svg>
`;
}

// ============================================================================
// CARD 3A: FULL-STACK ARSENAL (408 x 226)
// 4 clean horizontal strips — super spacious & crisp on Desktop AND Mobile!
// ============================================================================
function renderCardStack(t) {
  const shortLabels = ["Frontend", "Backend", "Data & Ops", "AI & Tools"];
  const rows = config.techStack
    .map((item, idx) => {
      const y = 58 + idx * 38;
      const accent = t.accent[item.accent] || t.accent.cyan;
      const soft = t.accent[`${item.accent}Soft`] || t.accent.cyanSoft;
      const border = t.accent[`${item.accent}Border`] || t.accent.cyanBorder;
      const badgeText = shortLabels[idx] || item.title;
      return `
  <g transform="translate(24, ${y})">
    <rect width="360" height="31" rx="9" fill="${t.innerBg}" stroke="${t.innerBorder}" stroke-width="1"/>
    <rect x="5" y="4.5" width="84" height="22" rx="6.5" fill="${soft}" stroke="${border}" stroke-width="0.9"/>
    <circle cx="15" cy="15.5" r="2.6" fill="${accent}"/>
    <text x="23" y="19" font-family="${FONT_MONO}" font-size="10.2" font-weight="700" fill="${accent}">${esc(badgeText)}</text>
    <text x="100" y="19.5" font-family="${FONT_MONO}" font-size="10.8" fill="${t.textSecondary}">${esc(item.items)}</text>
  </g>`;
    })
    .join("");

  return `<svg xmlns="http://www.w3.org/2000/svg" width="408" height="226" viewBox="0 0 408 226" fill="none">
  <defs>
    <linearGradient id="cardGrad" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="${t.cardTop}"/>
      <stop offset="100%" stop-color="${t.cardBottom}"/>
    </linearGradient>
    <linearGradient id="sheenGrad" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="${t.sheen}" stop-opacity="0"/>
      <stop offset="50%" stop-color="${t.sheen}" stop-opacity="1"/>
      <stop offset="100%" stop-color="${t.sheen}" stop-opacity="0"/>
    </linearGradient>
    ${cardShadowDef(t)}
  </defs>

  <g${shadowAttr(t)}>
    <rect x="4" y="4" width="400" height="218" rx="20" fill="url(#cardGrad)" stroke="${t.cardBorder}" stroke-width="1"/>
  </g>
  <rect x="36" y="4.5" width="336" height="1" fill="url(#sheenGrad)"/>

  <text x="24" y="35" font-family="${FONT_MONO}" font-size="11.5" font-weight="700" letter-spacing="1.1" fill="${t.accent.cyan}">TECH STACK</text>
  <text x="112" y="35" font-family="${FONT_SANS}" font-size="11.8" fill="${t.textMuted}">· 全栈技能版图</text>
  <g transform="translate(302, 20)">
    <rect width="82" height="21" rx="10.5" fill="${t.chipBg}" stroke="${t.chipBorder}" stroke-width="1"/>
    <text x="41" y="14" text-anchor="middle" font-family="${FONT_MONO}" font-size="9.5" font-weight="600" fill="${t.textSecondary}">END-TO-END</text>
  </g>
  ${rows}
</svg>
`;
}

// ============================================================================
// CARD 3B: NOW & NEXT LAUNCHPAD (408 x 226)
// ============================================================================
function renderCardJourney(t) {
  const rows = config.milestones
    .map((item, idx) => {
      const y = 62 + idx * 52;
      const accent = t.accent[item.accent] || t.accent.emerald;
      const soft = t.accent[`${item.accent}Soft`] || t.accent.emeraldSoft;
      return `
  <g transform="translate(24, ${y})">
    <circle cx="11" cy="13" r="9" fill="${soft}"/>
    <circle cx="11" cy="13" r="3.8" fill="${accent}"/>
    <text x="32" y="14" font-family="${FONT_SANS}" font-size="13" font-weight="700" fill="${t.textPrimary}">${esc(item.title)}</text>
    <text x="32" y="32" font-family="${FONT_SANS}" font-size="11.6" fill="${t.textSecondary}">${esc(item.desc)}</text>
  </g>`;
    })
    .join("");

  return `<svg xmlns="http://www.w3.org/2000/svg" width="408" height="226" viewBox="0 0 408 226" fill="none">
  <defs>
    <linearGradient id="cardGrad" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="${t.cardTop}"/>
      <stop offset="100%" stop-color="${t.cardBottom}"/>
    </linearGradient>
    <linearGradient id="sheenGrad" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="${t.sheen}" stop-opacity="0"/>
      <stop offset="50%" stop-color="${t.sheen}" stop-opacity="1"/>
      <stop offset="100%" stop-color="${t.sheen}" stop-opacity="0"/>
    </linearGradient>
    ${cardShadowDef(t)}
  </defs>

  <g${shadowAttr(t)}>
    <rect x="4" y="4" width="400" height="218" rx="20" fill="url(#cardGrad)" stroke="${t.cardBorder}" stroke-width="1"/>
  </g>
  <rect x="36" y="4.5" width="336" height="1" fill="url(#sheenGrad)"/>

  <text x="24" y="35" font-family="${FONT_MONO}" font-size="11.5" font-weight="700" letter-spacing="1.1" fill="${t.accent.emerald}">CURRENT FOCUS</text>
  <text x="136" y="35" font-family="${FONT_SANS}" font-size="11.8" fill="${t.textMuted}">· 近期聚焦</text>
  <line x1="24" y1="48" x2="384" y2="48" stroke="${t.divider}" stroke-width="1"/>
  <line x1="35" y1="84" x2="35" y2="170" stroke="${t.divider}" stroke-width="1.6" stroke-dasharray="3 3"/>
  ${rows}
</svg>
`;
}

// ============================================================================
// NAV PILLS (154 x 50 each)
// Desktop/Tablet: 4-in-a-row centered dock | Mobile (360px+): crisp 2x2 grid!
// ============================================================================
function renderNavPillSvg(t, { title, subtitle, accentKey, iconPath }) {
  const accent = t.accent[accentKey] || t.accent.cyan;
  const soft = t.accent[`${accentKey}Soft`] || t.accent.cyanSoft;
  const border = t.accent[`${accentKey}Border`] || t.accent.cyanBorder;

  return `<svg xmlns="http://www.w3.org/2000/svg" width="154" height="50" viewBox="0 0 154 50" fill="none">
  <defs>
    <linearGradient id="pillGrad" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="${t.cardTop}"/>
      <stop offset="100%" stop-color="${t.cardBottom}"/>
    </linearGradient>
    ${cardShadowDef(t)}
  </defs>
  <g${shadowAttr(t)}>
    <rect x="3" y="3" width="148" height="44" rx="13" fill="url(#pillGrad)" stroke="${t.cardBorder}" stroke-width="1"/>
  </g>
  <rect x="10" y="10.5" width="29" height="29" rx="8" fill="${soft}" stroke="${border}" stroke-width="1"/>
  <g transform="translate(16.5, 17)" fill="none" stroke="${accent}" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">
    ${iconPath}
  </g>
  <text x="46" y="23" font-family="${FONT_SANS}" font-size="11.6" font-weight="700" fill="${t.textPrimary}">${esc(title)}</text>
  <text x="46" y="37" font-family="${FONT_MONO}" font-size="9.4" fill="${t.textMuted}">${esc(subtitle)}</text>
  <path d="M135 21 H141 V27 M141 21 L133 29" stroke="${t.textMuted}" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
</svg>
`;
}

// ============================================================================
// COMPACT RESPONSIVE SNAKE HEADER & FOOTER CAPSULES (408 x 52)
// Centered crisp capsule on Desktop; clean full-width crisp pill on Mobile!
// ============================================================================
function renderSnakeHeaderSvg(t) {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="408" height="52" viewBox="0 0 408 52" fill="none">
  <defs>
    <linearGradient id="barGrad" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="${t.cardTop}"/>
      <stop offset="100%" stop-color="${t.cardBottom}"/>
    </linearGradient>
    ${cardShadowDef(t)}
  </defs>
  <g${shadowAttr(t)}>
    <rect x="4" y="4" width="400" height="44" rx="14" fill="url(#barGrad)" stroke="${t.cardBorder}" stroke-width="1"/>
  </g>
  <rect x="16" y="13" width="26" height="26" rx="7.5" fill="${t.accent.emeraldSoft}" stroke="${t.accent.emeraldBorder}" stroke-width="1"/>
  <rect x="21.5" y="18.5" width="5.5" height="5.5" rx="1.4" fill="${t.accent.emerald}" opacity="0.5"/>
  <rect x="29.5" y="18.5" width="5.5" height="5.5" rx="1.4" fill="${t.accent.amber}"/>
  <rect x="21.5" y="26.5" width="5.5" height="5.5" rx="1.4" fill="${t.accent.emerald}"/>
  <rect x="29.5" y="26.5" width="5.5" height="5.5" rx="1.4" fill="${t.accent.emerald}" opacity="0.75"/>
  <text x="52" y="30" font-family="${FONT_MONO}" font-size="11.5" font-weight="700" letter-spacing="0.8" fill="${t.textPrimary}">CONTRIBUTION SNAKE</text>
  <text x="206" y="30" font-family="${FONT_SANS}" font-size="11.5" fill="${t.textSecondary}">· 贡献图贪吃蛇</text>
  <g transform="translate(314, 15)">
    <rect width="78" height="22" rx="11" fill="${t.innerBg}" stroke="${t.innerBorder}" stroke-width="1"/>
    <circle cx="12" cy="11" r="2.7" fill="${t.accent.emerald}"/>
    <text x="21" y="14.5" font-family="${FONT_MONO}" font-size="9.5" font-weight="600" fill="${t.textSecondary}">AUTO 12H</text>
  </g>
</svg>
`;
}

function renderFooterSvg(t) {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="408" height="54" viewBox="0 0 408 54" fill="none">
  <defs>
    <linearGradient id="footGrad" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="${t.cardTop}"/>
      <stop offset="50%" stop-color="${t.cardBottom}"/>
      <stop offset="100%" stop-color="${t.cardTop}"/>
    </linearGradient>
    <linearGradient id="footAccent" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="${t.accent.amber}" stop-opacity="0"/>
      <stop offset="50%" stop-color="${t.accent.amber}" stop-opacity="0.75"/>
      <stop offset="100%" stop-color="${t.accent.cyan}" stop-opacity="0"/>
    </linearGradient>
    ${cardShadowDef(t)}
  </defs>
  <g${shadowAttr(t)}>
    <rect x="4" y="4" width="400" height="46" rx="14" fill="url(#footGrad)" stroke="${t.cardBorder}" stroke-width="1"/>
  </g>
  <rect x="64" y="4.5" width="280" height="1.2" fill="url(#footAccent)"/>
  <circle cx="24" cy="27" r="3.6" fill="${t.accent.amber}"/>
  <text x="36" y="31" font-family="${FONT_SANS}" font-size="11.8" font-weight="500" fill="${t.textSecondary}">${esc(config.sloganZh)}</text>
  <text x="386" y="31" text-anchor="end" font-family="${FONT_MONO}" font-size="10.8" font-weight="700" fill="${t.textMuted}">${esc(config.nickname)} · GITHUB</text>
</svg>
`;
}

function renderPreviewSnakeSvg(t) {
  const cols = 52;
  const rows = 7;
  const cell = 12;
  const gap = 3.5;
  const startX = 24;
  const startY = 20;
  const levels = [t.snakeEmpty, t.snakeL1, t.snakeL2, t.snakeL3, t.snakeL4];

  let cells = "";
  for (let c = 0; c < cols; c++) {
    for (let r = 0; r < rows; r++) {
      const hash = Math.abs(
        Math.sin((c + 1) * 12.9898 + (r + 1) * 78.233) * 43758.5453
      );
      const v = hash - Math.floor(hash);
      let lvl = 0;
      if (v > 0.88) lvl = 4;
      else if (v > 0.72) lvl = 3;
      else if (v > 0.54) lvl = 2;
      else if (v > 0.36) lvl = 1;
      const x = startX + c * (cell + gap);
      const y = startY + r * (cell + gap);
      cells += `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${cell}" height="${cell}" rx="3" fill="${levels[lvl]}"/>`;
    }
  }

  const snakeY = startY + 3 * (cell + gap);
  const segs = [0, 1, 2, 3, 4, 5]
    .map((idx) => {
      const opacity = (1 - idx * 0.13).toFixed(2);
      const fill = idx === 0 ? t.snakeHead : t.snakeBody;
      const offsetX = -idx * (cell + gap);
      return `<rect x="${offsetX.toFixed(1)}" y="0" width="${cell}" height="${cell}" rx="3.5" fill="${fill}" opacity="${opacity}"/>`;
    })
    .join("");

  return `<svg xmlns="http://www.w3.org/2000/svg" width="850" height="148" viewBox="0 0 850 148" fill="none">
  <style>
    @keyframes snakeGlide {
      0% { transform: translate(${(startX + 4 * (cell + gap)).toFixed(1)}px, ${snakeY.toFixed(1)}px); }
      25% { transform: translate(${(startX + 26 * (cell + gap)).toFixed(1)}px, ${snakeY.toFixed(1)}px); }
      30% { transform: translate(${(startX + 26 * (cell + gap)).toFixed(1)}px, ${(snakeY - 2 * (cell + gap)).toFixed(1)}px); }
      55% { transform: translate(${(startX + 46 * (cell + gap)).toFixed(1)}px, ${(snakeY - 2 * (cell + gap)).toFixed(1)}px); }
      60% { transform: translate(${(startX + 46 * (cell + gap)).toFixed(1)}px, ${(snakeY + 2 * (cell + gap)).toFixed(1)}px); }
      85% { transform: translate(${(startX + 14 * (cell + gap)).toFixed(1)}px, ${(snakeY + 2 * (cell + gap)).toFixed(1)}px); }
      90% { transform: translate(${(startX + 14 * (cell + gap)).toFixed(1)}px, ${snakeY.toFixed(1)}px); }
      100% { transform: translate(${(startX + 4 * (cell + gap)).toFixed(1)}px, ${snakeY.toFixed(1)}px); }
    }
    .snake-demo {
      animation: snakeGlide 12s linear infinite;
    }
  </style>
  <rect x="4" y="4" width="842" height="140" rx="18" fill="${t.cardBottom}" stroke="${t.cardBorder}" stroke-width="1"/>
  ${cells}
  <g class="snake-demo">
    ${segs}
  </g>
</svg>
`;
}

const NAV_ITEMS = [
  {
    key: "profile",
    title: "GitHub 主页",
    subtitle: "Profile",
    accentKey: "amber",
    iconPath: `<path d="M9.5 14.5v-2.2c0-.7-.2-1.3-.6-1.7 2.1-.2 4.3-1 4.3-4.6 0-1-.4-1.9-1-2.5.1-.2.4-1.2-.1-2.5 0 0-.8-.3-2.6 1a9 9 0 0 0-4.7 0C3 .7 2.2 1 2.2 1c-.5 1.3-.2 2.3-.1 2.5-.6.6-1 1.5-1 2.5 0 3.6 2.2 4.4 4.3 4.6-.3.3-.5.8-.6 1.4-.5.2-1.9.7-2.7-.8 0 0-.5-.9-1.4-1 0 0-.9 0-.1.6 0 0 .6.3 1 1.3 0 0 .5 1.7 3.1 1.1v1.3"/>`,
  },
  {
    key: "repos",
    title: "代码仓库",
    subtitle: "Repositories",
    accentKey: "cyan",
    iconPath: `<path d="M2.5 3.5A1.5 1.5 0 0 1 4 2h9.5v11.5H4a1.5 1.5 0 0 0-1.5 1.5V3.5z"/><path d="M2.5 13.5A1.5 1.5 0 0 1 4 12h9.5"/><line x1="6" y1="5.5" x2="10.5" y2="5.5"/>`,
  },
  {
    key: "stars",
    title: "星标收藏",
    subtitle: "Stars",
    accentKey: "emerald",
    iconPath: `<polygon points="8 1.5 10.1 5.7 14.7 6.4 11.3 9.7 12.1 14.3 8 12.1 3.9 14.3 4.7 9.7 1.3 6.4 5.9 5.7 8 1.5"/>`,
  },
  {
    key: "follow",
    title: "关注动态",
    subtitle: "Followers",
    accentKey: "violet",
    iconPath: `<circle cx="8" cy="5.2" r="2.8"/><path d="M2.5 14c.6-2.6 2.8-4.2 5.5-4.2s4.9 1.6 5.5 4.2"/>`,
  },
];

for (const themeKey of ["dark", "light"]) {
  const t = THEMES[themeKey];
  fs.writeFileSync(
    path.join(assetsDir, `card-hero-${themeKey}.svg`),
    renderCardHero(t),
    "utf8"
  );
  fs.writeFileSync(
    path.join(assetsDir, `card-telemetry-${themeKey}.svg`),
    renderCardTelemetry(t),
    "utf8"
  );
  fs.writeFileSync(
    path.join(assetsDir, `card-code-${themeKey}.svg`),
    renderCardCode(t),
    "utf8"
  );
  fs.writeFileSync(
    path.join(assetsDir, `card-philosophy-${themeKey}.svg`),
    renderCardPhilosophy(t),
    "utf8"
  );
  fs.writeFileSync(
    path.join(assetsDir, `card-stack-${themeKey}.svg`),
    renderCardStack(t),
    "utf8"
  );
  fs.writeFileSync(
    path.join(assetsDir, `card-journey-${themeKey}.svg`),
    renderCardJourney(t),
    "utf8"
  );
  for (const nav of NAV_ITEMS) {
    fs.writeFileSync(
      path.join(assetsDir, `nav-${nav.key}-${themeKey}.svg`),
      renderNavPillSvg(t, nav),
      "utf8"
    );
  }
  fs.writeFileSync(
    path.join(assetsDir, `snake-header-${themeKey}.svg`),
    renderSnakeHeaderSvg(t),
    "utf8"
  );
  fs.writeFileSync(
    path.join(assetsDir, `footer-${themeKey}.svg`),
    renderFooterSvg(t),
    "utf8"
  );
  fs.writeFileSync(
    path.join(previewDir, `snake-demo-${themeKey}.svg`),
    renderPreviewSnakeSvg(t),
    "utf8"
  );
}

// Generate Responsive Modular README.md
const u = config.username;
const pic = (name, alt, width) => `<picture>
    <source media="(prefers-color-scheme: dark)" srcset="./assets/${name}-dark.svg" />
    <source media="(prefers-color-scheme: light)" srcset="./assets/${name}-light.svg" />
    <img alt="${alt}" src="./assets/${name}-dark.svg" width="${width}" />
  </picture>`;

const readme = `<div align="center">

<!-- ROW 1: HERO & TELEMETRY (2-col on Desktop, clean 1-col stack on Mobile) -->
<p align="center">
  ${pic("card-hero", `${config.nickname} — ${config.titleZh}`, 408)}
  ${pic("card-telemetry", "Daily Telemetry — Coffee & Full-Stack Status", 408)}
</p>

<!-- ROW 2: CODE BIO & PHILOSOPHY (2-col on Desktop, clean 1-col stack on Mobile) -->
<p align="center">
  ${pic("card-code", "developer.ts — Profile Code Card", 408)}
  ${pic("card-philosophy", "Engineering Philosophy — 开发信条", 408)}
</p>

<!-- ROW 3: TECH STACK & CURRENT FOCUS (2-col on Desktop, clean 1-col stack on Mobile) -->
<p align="center">
  ${pic("card-stack", "Full-Stack Tech Stack — 全栈技能版图", 408)}
  ${pic("card-journey", "Current Focus — 近期聚焦", 408)}
</p>

<!-- ROW 4: GITHUB QUICK DOCK (4-up on Desktop/Tablet, 2x2 grid on Mobile) -->
<p align="center">
  <a href="https://github.com/${u}">${pic("nav-profile", "GitHub 主页", 154)}</a>
  <a href="https://github.com/${u}?tab=repositories">${pic("nav-repos", "代码仓库", 154)}</a>
  <a href="https://github.com/${u}?tab=stars">${pic("nav-stars", "星标收藏", 154)}</a>
  <a href="https://github.com/${u}?tab=followers">${pic("nav-follow", "关注动态", 154)}</a>
</p>

<!-- ROW 5: CONTRIBUTION SNAKE -->
<p align="center">
  ${pic("snake-header", "Contribution Snake — 贡献图贪吃蛇", 408)}
</p>

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/${u}/${u}/output/github-snake-dark.svg" />
    <source media="(prefers-color-scheme: light)" srcset="https://raw.githubusercontent.com/${u}/${u}/output/github-snake.svg" />
    <img alt="GitHub Contribution Grid Snake Animation" src="https://raw.githubusercontent.com/${u}/${u}/output/github-snake-dark.svg" width="100%" />
  </picture>
</p>

<!-- FOOTER -->
<p align="center">
  ${pic("footer", config.sloganZh, 408)}
</p>

</div>
`;

fs.writeFileSync(path.join(rootDir, "README.md"), readme, "utf8");
console.log("Generated responsive modular dark & light Bento SVG assets and README.md successfully.");
