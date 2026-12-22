import type { ReactNode } from "react";

export function Seta({ diagonal = false }: { diagonal?: boolean }) {
  return (
    <svg aria-hidden="true" width="19" height="19" viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d={diagonal ? "M5 19 19 5M5 5h14v14" : "M4 12h16M13 5l7 7-7 7"} />
    </svg>
  );
}

type Props = {
  categoria: string;
  pergunta: string;
  resumo: string;
  botao: string;
  destino: string;
  apoio?: ReactNode;
  children: ReactNode;
  dataAntesDoBotao?: boolean;
};

export function Abertura({ categoria, pergunta, resumo, botao, destino, apoio, children, dataAntesDoBotao }: Props) {
  return (
    <section className="dark fundoV6">
      <div className="wrap internaV6" data-calendario={dataAntesDoBotao}>
        <div className="textoV6">
          <span className="chamadaV6">{categoria}</span>
          <h1>{pergunta}<span>?</span></h1>
          <p>{resumo}</p>
        </div>
        <div className="acoesV6">
          <a className="btn" href={destino}>{botao} <Seta /></a>
          {apoio}
        </div>
        <aside className="painelV6">{children}</aside>
      </div>
    </section>
  );
}
