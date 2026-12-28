"use client";

import { useState } from "react";
import { contato } from "@/conteudo/contato";

export function Saida() {
  const [estado, definir] = useState("inicio");
  async function confirmar() {
    definir("enviando");
    try {
      const codigo = new URLSearchParams(location.search).get("c");
      const r = await fetch("/api/radar", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ codigo }), referrerPolicy: "no-referrer",
        credentials: "omit", cache: "no-store", signal: AbortSignal.timeout(20000),
      });
      if (!r.ok || !(await r.json()).ok) throw new Error();
      history.replaceState(history.state, "", location.pathname);
      definir("saiu");
    } catch {
      definir("erro");
    }
  }
  return (
    <div aria-live="polite">
      {estado === "saiu" ? <>
        <h1>Pronto, você saiu da lista do Radar.</h1>
        <p>Se mudar de ideia, cadastre-se de novo em <a href="/radar">affluente.com.br/radar</a>.</p>
      </> : <>
        <h1>Quer sair da lista do Radar?</h1>
        <p>Você deixa de receber o boletim mensal. Outras mensagens que você pediu, como a da aula, não mudam.</p>
        <button type="button" className="btn" disabled={estado === "enviando"} onClick={confirmar}>
          {estado === "enviando" ? "Confirmando…" : "Confirmar saída"}
        </button>
        {estado === "erro" && <p role="alert">Não conseguimos confirmar a saída. Tente de novo ou escreva para <a href={"mailto:" + contato.email}>{contato.email}</a>.</p>}
      </>}
    </div>
  );
}
