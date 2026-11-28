import type { NextConfig } from "next";

/**
 * PREVIEW_EXPORT=1 produces a fully static build (out/) with relative asset
 * paths, so the page can be previewed from any static host or sub-path.
 * Production on ecommerce.core829.net uses the standard build.
 */
const isPreviewExport = process.env.PREVIEW_EXPORT === "1";

/**
 * Intestazioni di sicurezza, allineate a core829.net (stesso set: HSTS, nosniff,
 * frame DENY, referrer, permissions) con una CSP ristretta a ciò che la landing usa:
 * solo risorse proprie, nessuno script esterno, il modulo invia solo a /api/contact.
 */
const securityHeaders = [
  {
    key: "Content-Security-Policy",
    value: [
      "default-src 'self'",
      "script-src 'self' 'unsafe-inline'",
      "style-src 'self' 'unsafe-inline'",
      "img-src 'self' data: blob:",
      "font-src 'self' data:",
      "connect-src 'self'",
      "object-src 'none'",
      "base-uri 'self'",
      "form-action 'self'",
      "frame-ancestors 'none'",
      "upgrade-insecure-requests",
    ].join("; "),
  },
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), interest-cohort=()" },
];

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  images: { unoptimized: isPreviewExport },
  // L'export statico non può contenere route server: in preview si includono solo i file .tsx,
  // così app/api/contact/route.ts (.ts) resta fuori. In produzione è attivo.
  ...(isPreviewExport ? { output: "export", assetPrefix: ".", pageExtensions: ["tsx"] } : {}),
  // headers() non è supportato nell'export statico: attivo solo nel build normale (Vercel).
  ...(isPreviewExport ? {} : { headers: async () => [{ source: "/(.*)", headers: securityHeaders }] }),
};

export default nextConfig;
