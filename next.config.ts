import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // O catálogo antigo saiu do ar em 18/12/2026. Redirecionamento temporário:
  // o supplyia.com.br já redireciona inteiro para o affluente.com.br (configurado na Vercel).
  async redirects() {
    return [
      { source: "/catalogo", destination: "/", permanent: false },
      { source: "/catalogo.pdf", destination: "/", permanent: false },
    ];
  },
};

export default nextConfig;
