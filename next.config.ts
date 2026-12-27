import type { NextConfig } from "next";
import { resolveCmsConfig } from "./src/features/cms/config";

const isDev = process.env.NODE_ENV === "development";

/** Tracking hosts are allowed only when their account is configured. */
const usesMeta = Boolean(process.env.META_PIXEL_ID);
const usesGoogle = Boolean(process.env.GA_MEASUREMENT_ID);
const cms = resolveCmsConfig({
  SANITY_PROJECT_ID: process.env.SANITY_PROJECT_ID,
  SANITY_DATASET: process.env.SANITY_DATASET,
});
const hosts = (meta: string, google: string) =>
  `${usesMeta && meta ? ` ${meta}` : ""}${usesGoogle && google ? ` ${google}` : ""}`;

/** Add a host here before loading scripts, images or video from it. */
const contentSecurityPolicy = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ""}${hosts("https://connect.facebook.net", "https://www.googletagmanager.com")}`,
  "style-src 'self' 'unsafe-inline'",
  `img-src 'self' data: blob:${cms ? " https://cdn.sanity.io" : ""}${hosts("https://www.facebook.com", "https://www.googletagmanager.com https://*.google-analytics.com")}`,
  "media-src 'self' https:",
  "font-src 'self'",
  `connect-src 'self'${isDev ? " ws:" : ""}${hosts("https://www.facebook.com https://connect.facebook.net", "https://www.googletagmanager.com https://*.google-analytics.com https://*.analytics.google.com")}`,
  "object-src 'none'",
  "base-uri 'self'",
  `form-action 'self'${hosts("https://www.facebook.com", "")}`,
  `frame-src 'self'${hosts("https://www.facebook.com", "")}`,
  "frame-ancestors 'none'",
].join("; ");

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  poweredByHeader: false,
  images: {
    formats: ["image/avif", "image/webp"],
    // 50 is for photos. Leafy pictures are heavy, and it looks the same at this size.
    qualities: [50, 75],
    remotePatterns: cms
      ? [
          {
            protocol: "https",
            hostname: "cdn.sanity.io",
            pathname: `/images/${cms.projectId}/${cms.dataset}/**`,
          },
        ]
      : [],
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  async redirects() {
    return [{ source: "/products", destination: "/shop", permanent: false }];
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          { key: "Content-Security-Policy", value: contentSecurityPolicy },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=(), payment=()",
          },
        ],
      },
    ];
  },
};

export default nextConfig;
