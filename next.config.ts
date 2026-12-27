import type { NextConfig } from "next";

const csp = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${process.env.NODE_ENV === "development" ? " 'unsafe-eval'" : ""}`,
  "style-src 'self' 'unsafe-inline'", "img-src 'self' data:", "font-src 'self'", "connect-src 'self'",
  "form-action 'self'", "base-uri 'self'", "frame-ancestors 'none'",
].join("; ");

const config: NextConfig = {
  poweredByHeader: false,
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
      { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
    ] }, { source: "/view/:path*", headers: [{ key: "X-Robots-Tag", value: "noindex" }] }];
  },
};
export default config;
