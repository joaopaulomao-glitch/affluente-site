"use client";

import { useEffect, useRef } from "react";
import { Formulario } from "./formulario";

export function ListaEspera() {
  const janela = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const dialogo = janela.current!;
    function atualizar() {
      const { pathname, hash } = location;
      if ((pathname === "/" || pathname === "/formacao") && hash === "#lista-espera") {
        if (!dialogo.open) dialogo.showModal();
      } else if (dialogo.open) dialogo.close();
    }
    atualizar();
    window.addEventListener("hashchange", atualizar);
    return () => window.removeEventListener("hashchange", atualizar);
  }, []);

  return (
    <dialog
      ref={janela}
      className="listaEspera"
      aria-labelledby="titulo-espera"
      aria-describedby="texto-espera"
      onClose={() => {
        if (location.hash === "#lista-espera")
          history.replaceState(history.state, "", location.pathname + location.search);
      }}
    >
      <button type="button" className="fecharEspera" aria-label="Fechar lista de espera"
        onClick={() => janela.current?.close()}>
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor"
          strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
          <path d="M6 6l12 12M18 6 6 18" />
        </svg>
      </button>
      <span className="rotulo">FORMAÇÃO ON-LINE</span>
      <h2 id="titulo-espera">Lista de espera da Formação on-line</h2>
      <p id="texto-espera">
        Estamos avaliando uma versão gravada da Formação para equipes. Deixe seus dados e avisamos se ela sair. Sem preço e sem compromisso.
      </p>
      <Formulario tipo="espera" />
    </dialog>
  );
}
