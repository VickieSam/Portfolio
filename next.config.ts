import type { NextConfig } from "next";
import { siteUrl } from "./lib/site-url";

const csp = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${process.env.NODE_ENV === "development" ? " 'unsafe-eval'" : ""}`,
  "style-src 'self' 'unsafe-inline'", "img-src 'self' data:", "font-src 'self'", "connect-src 'self'",
  "form-action 'self'", "base-uri 'self'", "frame-ancestors 'none'",
  "object-src 'none'", "frame-src 'none'", "worker-src 'self'", "script-src-attr 'none'",
  ...(process.env.VERCEL ? ["upgrade-insecure-requests"] : []),
].join("; ");

const config: NextConfig = {
  poweredByHeader: false,
  productionBrowserSourceMaps: false,
  async redirects() {
    const opened = [{ type: "header" as const, key: "sec-fetch-dest", value: "document" }];
    return [
      { source: "/Effiong-Victory-Edikan-CV.pdf", destination: "/cv", permanent: false },
      { source: "/view/:file*", has: opened, destination: "/cv", permanent: false },
      { source: "/certificates/:file*", has: opened, destination: "/certifications", permanent: false },
      { source: "/work/:file*", has: opened, destination: "/projects", permanent: false },
    ];
  },
  async headers() {
    return [{ source: "/:path*", headers: [
      { key: "Content-Security-Policy", value: csp },
      { key: "X-Content-Type-Options", value: "nosniff" },
      { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
      { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=(), usb=()" },
      { key: "Strict-Transport-Security", value: "max-age=63072000" },
      { key: "Access-Control-Allow-Origin", value: new URL(siteUrl).origin }, // replaces the host's default of "any website"
      { key: "X-Frame-Options", value: "DENY" },
      { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
      { key: "X-Permitted-Cross-Domain-Policies", value: "none" },
    ] }, { source: "/view/:path*", headers: [{ key: "X-Robots-Tag", value: "noindex" }] },
      // Other websites cannot show the CV, certificates or work samples as their own
      ...["view", "certificates", "work"].map((d) => ({ source: `/${d}/:path*`, headers: [{ key: "Cross-Origin-Resource-Policy", value: "same-origin" }] })),
      { source: "/api/:path*", headers: [{ key: "Cache-Control", value: "no-store" }, { key: "X-Robots-Tag", value: "noindex" }] }];
  },
};
export default config;
