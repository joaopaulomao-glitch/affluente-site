"use client";
import { useState } from "react";
import { cenario } from "@/conteudo/cenario";
const n = (v: number) => v.toLocaleString("pt-BR");
export function Exemplo() {
  const [atraso, set] = useState<0 | 3 | 5>(3);
  const c = cenario(atraso);
  return (
    <section className="pair caso alt">
      <div className="wrap block">
        <div>
          <span className="eyebrow">Simulação com dados fictícios</span>
          <h2>O estoque dura {c.dias} dias. Quantas peças antecipar?</h2>
          <p>
            Na vazante do Rio Negro, a data de chegada pode mudar. A fábrica tem{" "}
            {n(c.saldo)} conectores e usa {c.consumo} por dia. A entrega está
            prevista para o início do {c.limite}º dia. Simule um atraso.
          </p>
          <div role="group" aria-label="Atraso da entrega" className="prazos">
            {([0, 3, 5] as const).map((d) => (
              <button
                type="button"
                key={d}
                onClick={() => set(d)}
                aria-pressed={d === atraso}
              >
                {d ? "+" + d + " dias" : "No prazo"}
              </button>
            ))}
          </div>
        </div>
        <div className="decisao" aria-live="polite" aria-atomic="true">
          <strong>
            Chegada no {c.chegada}º dia ·{" "}
            {atraso ? atraso + " dias sem insumo" : "Estoque suficiente"}
          </strong>
          <p className={atraso ? "perda" : ""}>
            R$ {n(c.risco)} <span>em risco</span>
          </p>
          <p>
            {atraso ? (
              <>
                Peça uma entrega parcial de <b>{n(c.antecipar)} conectores</b>{" "}
                até o início do {c.limite}º dia para cobrir o atraso.
              </>
            ) : (
              <>
                Confirme o horário de entrega. A linha usa os últimos{" "}
                {c.consumo} conectores no {c.dias}º dia.
              </>
            )}
          </p>
          <small>
            Se a linha parar por falta de conectores, cada dia de parada custa
            R$ {n(c.custoDia)} neste exemplo.
          </small>
          <a href="/aula" className="linkAula">
            Ver como analisar 500 pedidos na aula gratuita
          </a>
        </div>
      </div>
    </section>
  );
}
