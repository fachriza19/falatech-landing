import type { NextConfig } from "next";
const dev = process.env.NODE_ENV === "development";
const security = {
  "Content-Security-Policy":
    "default-src 'self'; script-src 'self' 'unsafe-inline' " +
    (dev ? "'unsafe-eval'" : "") +
    "; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob:; object-src 'none'; base-uri 'none'; frame-ancestors 'none'; form-action 'self'; connect-src 'self' " +
    (dev ? "ws: wss:" : ""),
  "X-Content-Type-Options": "nosniff",
  "X-Frame-Options": "DENY",
  "Referrer-Policy": "strict-origin-when-cross-origin",
  "Permissions-Policy": "camera=(), microphone=(), geolocation=(), payment=()",
  ...(!dev ? { "Strict-Transport-Security": "max-age=31536000" } : {}),
};
const config: NextConfig = {
  output: "standalone",
  outputFileTracingRoot: process.cwd(),
  devIndicators: false,
  poweredByHeader: false,
  async headers() {
    return [
      {
        source: "/:path*",
        headers: Object.entries(security).map(([key, value]) => ({
          key,
          value,
        })),
      },
    ];
  },
  async redirects() {
    return [
      "",
      "/products/:path*",
      "/open-source",
      "/about",
      "/contact",
      "/privacy",
      "/terms",
    ].map((p) => ({
      source: p || "/",
      destination: "/en" + p,
      permanent: false,
    }));
  },
};
export default config;
