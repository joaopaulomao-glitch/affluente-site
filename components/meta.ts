import type { Metadata } from "next";
export function meta(
  path: string,
  name: string,
  description: string,
  hide = false,
): Metadata {
  const title =
    path === "/"
      ? "Affluente | IA na rotina das equipes de abastecimento em Manaus"
      : name + " | Affluente";
  const url = "https://affluente.com.br" + path;
  const images = [
    {
      url: "/og-affluente.png",
      width: 1200,
      height: 630,
      alt: "Affluente. Abastecimento sem falta.",
    },
  ];
  return {
    title,
    description,
    alternates: { canonical: url },
    robots:
      hide ||
      process.env.NEXT_PUBLIC_PREVIA === "1" ||
      process.env.NEXT_PUBLIC_REVISAO === "1"
        ? { index: false, follow: false }
        : undefined,
    openGraph: {
      title,
      description,
      url,
      images,
      locale: "pt_BR",
      type: "website",
    },
    twitter: { card: "summary_large_image", title, description, images },
  };
}
