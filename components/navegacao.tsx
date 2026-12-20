"use client";
import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { medir } from "./medicao";
import { contato } from "@/conteudo/contato";
export function Origem() {
  useEffect(() => {
    const pagina = location.pathname.replace(/\/$/, "") || "/";
    if (pagina.includes("inscricao-feita") || pagina.includes("pedido-enviado"))
      return;
    medir("visita", pagina);
    function registrar(e: MouseEvent) {
      if (
        e.target instanceof Element &&
        e.target.closest("a")?.getAttribute("href") === contato.agenda
      )
        medir("agenda", pagina);
    }
    document.addEventListener("click", registrar);
    return () => document.removeEventListener("click", registrar);
  }, []);
  useEffect(() => {
    try {
      const p = new URLSearchParams(location.search);
      const origem = Object.fromEntries(
        ["utm_source", "utm_medium", "utm_campaign"].map((k) => [
          k,
          (p.get(k) || "").slice(0, 120),
        ]),
      );
      if (Object.values(origem).some(Boolean))
        sessionStorage.setItem("origem", JSON.stringify(origem));
    } catch {}
  }, []);
  return null;
}
export function Topo() {
  const path = usePathname() || "/";
  return (
    <header>
      <div className="wrap top">
        <a className="logo" aria-label="Affluente, início" href="/">
          <img
            width="158"
            height="29"
            alt="Affluente"
            src="/affluente-logo.svg"
          />
        </a>
        <nav aria-label="Principal">
          {[
            ["/formacao", "Formação"],
            ["/aplicacao", "Aplicação"],
            ["/radar", "Radar"],
            ["/aula", "Próxima aula"],
          ].map(([url, title]) => (
            <a
              key={url}
              href={url}
              aria-current={path.startsWith(url) ? "page" : undefined}
            >
              {url === "/aula" && (
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                  aria-hidden="true"
                >
                  <rect x="3" y="5" width="18" height="16" rx="2" />
                  <path d="M7 3v4m10-4v4M3 10h18" />
                </svg>
              )}
              {title}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}
