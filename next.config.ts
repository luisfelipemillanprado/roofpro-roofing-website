import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

const isDev = process.env.NODE_ENV === "development";

/* the docs' "Without Nonces" policy, plus what the offices map needs */
const csp = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ""}`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' blob: data:",
  "font-src 'self'",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
  /* dev serves plain http, where an upgraded redirect fails (the locale switch to /) */
  ...(isDev ? [] : ["upgrade-insecure-requests"]),
  /* map style, tiles, glyphs and sprites: the host of styleUrl in data/features/service-areas.ts */
  "connect-src 'self' https://tiles.openfreemap.org",
  /* MapLibre's documented requirement for its worker */
  "worker-src 'self'",
].join("; ");

/* products renamed or swapped since the shop went live: old slug → new slug */
const movedProducts = {
  "amerimax-5612400120": "gibraltar-v18g",
  "bmi-chova": "gaf-tri-ply-sbs-granule",
  "brakki-10pc": "brakki-ribbed-gray-10pc",
  "brakki-19pc": "brakki-ribbed-gray-20pc",
  "brakki-20pc": "brakki-tile-gray-20pc",
  "brakki-21pc": "brakki-tile-terracotta-20pc",
  "brakki-22pc": "brakki-corrugated-20pc",
  "duration-designer-slatestone-gray": "duration-slatestone-gray",
  "gibraltar-08328": "gibraltar-08331",
  "isopan-isodomus-panel": "fabral-5-rib-galvanized",
  "kovertech-gold": "mfm-peel-seal-aluminum",
  "oatey-11872": "oatey-11871",
  "ormiflex-profesional": "gaf-liberty-sbs-cap",
  "protect-a1": "gaf-deck-armor",
  "steeldash-tube-14ga-2in": "steeldash-tube-14ga-4in",
  "supatool-20in": "stanley-20-527",
  "tac-203-premium-spray": "carlisle-cav-grip-3",
  "trapezoidal-panel-closure": "union-master-rib-closure",
};

const nextConfig: NextConfig = {
  /* the VPS image runs .next/standalone (server.js + only the traced modules); Vercel ignores it */
  output: "standalone",
  /* pin the root here, or a stray home-directory lockfile is inferred instead */
  turbopack: {
    root: import.meta.dirname,
  },
  /* hide the floating dev indicator badge */
  devIndicators: false,
  /* CLAUDE.md already instructs agents; keep next dev from writing an AGENTS.md */
  agentRules: false,
  experimental: {
    /* root layout sits under [locale], so unmatched urls need app/global-not-found.tsx */
    globalNotFound: true,
    /* since 16.5 next dev writes an upgrade block to AGENTS.md unless this is off */
    agentUpgrade: false,
  },
  /* AVIF first (about 45% lighter than WebP at the same look), WebP for browsers without it */
  images: {
    formats: ["image/avif", "image/webp"],
    /* 10 srcset widths instead of 15: a fixed `sizes` lists them all, so a 26px logo carried 15 urls */
    deviceSizes: [640, 828, 1200, 1920, 2048, 3840],
    imageSizes: [64, 128, 256, 384],
  },
  /* no X-Powered-By: the stack is nobody's business */
  poweredByHeader: false,
  /* one entry per locale: these match before the routing that would localize them */
  async redirects() {
    return Object.entries(movedProducts).flatMap(([from, to]) =>
      ["/shop", "/es/shop"].map((shop) => ({
        source: `${shop}/${from}`,
        destination: `${shop}/${to}`,
        permanent: true,
      })),
    );
  },
  /* hardening on every response; nonces would end static rendering, so scripts keep 'unsafe-inline' */
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "Content-Security-Policy", value: csp },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
          { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
        ],
      },
    ];
  },
};

/* finds src/i18n/request.ts on its own (next-intl docs) */
const withNextIntl = createNextIntlPlugin();

export default withNextIntl(nextConfig);
