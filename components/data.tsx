"use client";
import { useSyncExternalStore } from "react";
import { dataCurta, hora, type calendario } from "@/conteudo/aulas";

type Estado = ReturnType<typeof calendario> & { agora: number; sala: boolean };
const ouvintes = new Set<() => void>();
let estado: Estado | null | undefined;
let timer: number;
let requisicao: AbortController | undefined;

function atualizar(novo: typeof estado) {
  estado = novo;
  for (const avisar of ouvintes) avisar();
}

async function consultar() {
  window.clearTimeout(timer);
  requisicao?.abort();
  const controle = new AbortController();
  requisicao = controle;
  const inicio = performance.now();
  try {
    const r = await fetch("/api/aula", {
      cache: "no-store",
      signal: AbortSignal.any([controle.signal, AbortSignal.timeout(8000)]),
    });
    if (!r.ok) throw Error();
    const novo: Estado = await r.json();
    if (controle.signal.aborted) return;
    atualizar(novo);
    // O servidor informa o intervalo. O relógio do aparelho não decide a data.
    const atraso = (performance.now() - inicio) / 2;
    const falta = novo.troca === null ? 45000 : novo.troca - novo.agora - atraso;
    timer = window.setTimeout(consultar, Math.max(20, Math.min(45000, falta)));
  } catch {
    if (controle.signal.aborted) return;
    atualizar(null);
    timer = window.setTimeout(consultar, 5000);
  }
}
function voltar() {
  if (!document.hidden) void consultar();
}
function observar(avisar: () => void) {
  ouvintes.add(avisar);
  if (ouvintes.size === 1) {
    void consultar();
    document.addEventListener("visibilitychange", voltar);
    window.addEventListener("focus", voltar);
    window.addEventListener("pageshow", voltar);
  }
  return () => {
    ouvintes.delete(avisar);
    if (ouvintes.size) return;
    window.clearTimeout(timer);
    requisicao?.abort();
    estado = undefined;
    document.removeEventListener("visibilitychange", voltar);
    window.removeEventListener("focus", voltar);
    window.removeEventListener("pageshow", voltar);
  };
}
export function useAula(ativo = true) {
  return useSyncExternalStore(ativo ? observar : ignorar, () => estado, () => undefined);
}
function ignorar() { return () => {}; }

export function Faixa() {
  const atual = useAula();
  return atual?.aoVivo ? (
    <aside className="aulaViva" role="status">
      A aula de hoje está acontecendo. <a href="/entrar">Entrar agora</a>
    </aside>
  ) : null;
}
export function Repeticao() {
  const atual = useAula();
  return atual?.proxima ? (
    <p className="semanal">Não pode nesta terça? A aula se repete toda semana, no mesmo horário.</p>
  ) : null;
}

export function DataAula() {
  const atual = useAula();
  const a = atual?.proxima;
  return (
    <>
      <Faixa />
      {atual?.aoVivo && <strong className="inscricoes">Inscrições para a próxima aula</strong>}
      <p className="date" aria-live="polite">
        {a ? dataCurta(a) + " às " + hora(a)
          : atual === undefined ? "Consultando a data…"
          : atual === null ? "Tentando consultar a data…"
          : "Próxima data em breve"}
      </p>
    </>
  );
}

// A abertura e os formulários compartilham a mesma consulta ao calendário.
export function DataDestaque({ compacta = false }: { compacta?: boolean }) {
  const atual = useAula();
  const a = atual?.proxima;
  if (!a) return (
    <span role="status" className="esperaData">
      {atual === undefined ? "Consultando a data…" : atual === null ? "Tentando consultar a data…" : "Próxima data em breve"}
    </span>
  );
  const [ano, mes, dia] = a.data.split("-");
  const nome = new Date(Date.UTC(+ano, +mes - 1, +dia)).toLocaleString("pt-BR", {month: "long", timeZone: "UTC"});
  return compacta ? (
    <>
      <time dateTime={a.data} className="diaCurto"><b>{dia}</b>{nome.slice(0, 3)}</time>
      <div className="horarioCurto">
        <strong>{atual.aoVivo ? "Próxima aula grátis" : "Aula grátis ao vivo"}</strong>
        <span>{dataCurta(a).split(",")[0]}, {hora(a)} em Manaus · 30 min</span>
      </div>
    </>
  ) : (
    <>
      <small className="legendaV6">{atual.aoVivo ? "Inscrições para a próxima aula" : "Próxima aula"} / On-line</small>
      <time dateTime={a.data} className="diaExtenso">
        <b>{dia}</b><span>{nome}<small>{dataCurta(a).split(",")[0]}-feira · {ano}</small></span>
      </time>
      <div className="horaExtenso"><b>{hora(a)}</b> Horário de Manaus</div>
      <span>30 minutos · Ao vivo · Sem gravação</span>
    </>
  );
}
