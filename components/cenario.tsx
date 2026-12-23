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
          <span className="eyebrow">Exercício da aula · fábrica fictícia</span>
          <h2>O fornecedor atrasou. Quantas peças pedir antes?</h2>
          <p>
            Na vazante do Rio Negro, a chegada pode atrasar. A fábrica tem{" "}
            {n(c.saldo)} conectores e usa {c.consumo} por dia, então o estoque
            dura {c.dias} dias. A entrega estava marcada para o início do{" "}
            {c.limite}º dia. Escolha o atraso e veja a conta.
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
            {atraso ? atraso + " dias sem conector" : "Sem falta"}
          </strong>
          <p className={atraso ? "perda" : ""}>
            {atraso ? n(c.antecipar) : "Nenhum"}{" "}
            <span>{atraso ? "conectores" : "conector"} para antecipar</span>
          </p>
          <p>
            {atraso ? (
              <>
                Peça ao fornecedor uma entrega parcial de{" "}
                <b>{n(c.antecipar)} conectores</b> até o início do {c.limite}º
                dia. O restante pode chegar depois.
              </>
            ) : (
              <>
                Confirme o horário de entrega. A linha usa os últimos{" "}
                {c.consumo} conectores no {c.dias}º dia.
              </>
            )}
          </p>
          <small>
            Na aula, essa conta é feita na planilha e conferida antes de a IA
            escrever a cobrança.
          </small>
          <a href="/aula" className="linkAula">
            Ver essa conta na aula gratuita
          </a>
        </div>
      </div>
    </section>
  );
}
