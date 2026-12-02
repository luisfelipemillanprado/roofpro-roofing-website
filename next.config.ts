import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  /* pin the root here, or a stray home-directory lockfile is inferred instead */
  turbopack: {
    root: import.meta.dirname,
  },
  /* hide the floating dev indicator badge */
  devIndicators: false,
  images: {
    formats: ["image/avif", "image/webp"],
  },
  /* CLAUDE.md already instructs agents; keep next dev from writing an AGENTS.md */
  agentRules: false,
  experimental: {
    /* root layout sits under [locale], so unmatched urls need app/global-not-found.tsx */
    globalNotFound: true,
  },
};

const withNextIntl = createNextIntlPlugin("./src/i18n/request.ts");

export default withNextIntl(nextConfig);
