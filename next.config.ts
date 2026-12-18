import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // O catálogo da SupplyIA saiu do ar em 18/12/2026. Redirecionamento temporário:
  // quando o affluente.com.br entrar, o domínio inteiro passa a redirecionar para lá.
  async redirects() {
    return [
      { source: "/catalogo", destination: "/", permanent: false },
      { source: "/catalogo.pdf", destination: "/", permanent: false },
    ];
  },
};

export default nextConfig;
