import localFont from "next/font/local";
import "./globals.css";
import "./aberturas.css";
import { Topo, Origem } from "@/components/navegacao";
import { ListaEspera } from "@/components/lista-espera";
const inter = localFont({
  src: "./fonts/inter.woff2",
  weight: "100 900",
  display: "swap",
  variable: "--inter",
});
const mono = localFont({
  src: "./fonts/jetbrains-mono.woff2",
  weight: "100 800",
  display: "swap",
  variable: "--mono",
});
export const metadata = {
  metadataBase: new URL("https://affluente.com.br"),
  icons: { icon: "/affluente-simbolo.svg", shortcut: "/favicon-32.png" },
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className={inter.variable + " " + mono.variable}>
      <body>
        <a className="skip" href="#conteudo">
          Ir para o conteúdo
        </a>
        <Origem />
        <Topo />
        <main id="conteudo" tabIndex={-1}>{children}</main>
        {process.env.VERCEL_ENV === "preview" && <ListaEspera />}
        <footer>
          <div className="wrap foot">
            <a href="/">
              <img
                src="/affluente-logo-frase-claro.svg"
                alt="Affluente. Abastecimento sem falta."
                width="143"
              />
            </a>
            <span>Manaus, AM</span>
            <nav aria-label="Rodapé">
              <a href="/formacao">Formação</a>
              <a href="/formacao/rh">Ficha para o RH</a>
              <a href="/aplicacao">Aplicação</a>
              <a href="/radar">Radar</a>
              <a href="/onde-usar">Onde usar IA no abastecimento</a>
              <a href="/privacidade">Privacidade</a>
            </nav>
          </div>
        </footer>
      </body>
    </html>
  );
}
