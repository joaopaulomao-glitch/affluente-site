import type { Metadata } from "next";
import "./globals.css";

const titulo = "Affluente: abastecimento sem falta";
const descricao =
  "A SupplyIA agora é Affluente. Ajudamos a indústria de Manaus a não parar por falta de insumo.";

export const metadata: Metadata = {
  metadataBase: new URL("https://supplyia.com.br"),
  title: titulo,
  description: descricao,
  icons: { icon: "/affluente-simbolo.svg", shortcut: "/affluente-simbolo.svg" },
  openGraph: {
    title: titulo,
    description: descricao,
    images: [{ url: "/og-affluente.png", width: 1200, height: 630, alt: "Affluente. Abastecimento sem falta." }],
    locale: "pt_BR",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: titulo,
    description: descricao,
    images: ["/og-affluente.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
