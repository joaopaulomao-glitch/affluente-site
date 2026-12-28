import type { NextConfig } from "next";
const preview = process.env.SITES_PREVIEW_BUILD === "1";
const config: NextConfig = {
  devIndicators: false,
  poweredByHeader: false,
  ...(preview
    ? { output: "export", trailingSlash: true }
    : {
        async headers() {
          return [
            {
              source: "/:path*",
              headers: [
                { key: "X-Content-Type-Options", value: "nosniff" },
                { key: "X-Frame-Options", value: "DENY" },
                { key: "Content-Security-Policy", value: "frame-ancestors 'none'" },
                { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
                {
                  key: "Permissions-Policy",
                  value: "camera=(), microphone=(), geolocation=()",
                },
              ],
            },
            {
              source: "/radar/sair",
              headers: [
                { key: "Referrer-Policy", value: "no-referrer" },
                { key: "X-Robots-Tag", value: "noindex, nofollow" },
                { key: "Cache-Control", value: "private, no-store" },
              ],
            },
          ];
        },
        async redirects() {
          return ["/catalogo", "/catalogo.pdf"].map((source) => ({
            source,
            destination: "/",
            permanent: false,
          }));
        },
      }),
  env: {
    NEXT_PUBLIC_PREVIA: preview ? "1" : "0",
    NEXT_PUBLIC_REVISAO: process.env.VERCEL_ENV === "preview" ? "1" : "0",
  },
};
export default config;
