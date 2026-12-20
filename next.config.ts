import type { NextConfig } from "next";
const preview = process.env.SITES_PREVIEW_BUILD === "1";
const config: NextConfig = {
  devIndicators: false,
  poweredByHeader: false,
  ...(preview
    ? { output: "export", trailingSlash: true }
    : {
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
