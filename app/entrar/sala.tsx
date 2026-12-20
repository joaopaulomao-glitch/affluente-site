"use client";
import { useAula } from "@/components/data";
import { antecedencia, agenda, dataCurta, duracao, hora } from "@/conteudo/aulas";
import { contato } from "@/conteudo/contato";

export function Sala() {
  const estado = useAula();
  const a = estado?.proxima;
  return (
    <div aria-live="polite">
      {estado === undefined ? <h1>Consultando a sala…</h1>
        : estado === null ? <>
          <h1>Não conseguimos confirmar o horário.</h1>
          <a className="btn" href={contato.whatsapp}>Falar pelo WhatsApp</a>
        </> : estado.aberta ? <>
          <h1>{estado.aoVivo ? "A aula de hoje está acontecendo." : "A sala está aberta."}</h1>
          {estado.sala ? <a className="btn" href="/entrar">Entrar na sala</a> : <>
            <p>O acesso direto está indisponível. Peça o link pelo WhatsApp.</p>
            <a className="btn" href={contato.whatsapp}>Pedir o link pelo WhatsApp</a>
          </>}
        </> : a ? <>
          <h1>A próxima aula é <span>{dataCurta(a).toLowerCase()}, às {hora(a)}.</span></h1>
          <p>A sala abre {antecedencia} min antes. Se ficar nesta página, o botão de entrada aparecerá aqui.</p>
          <p className="detalhe">Horário de Manaus · {duracao} min · On-line</p>
          <a className="btn" download={"affluente-" + a.data + ".ics"}
             href={"data:text/calendar;charset=utf-8," + encodeURIComponent(agenda(a, estado.agora))}>
            Colocar na minha agenda
          </a>
        </> : <h1>Próxima data em breve</h1>}
      <div><a className="inscrever" href="/aula">Ver a aula e fazer minha inscrição</a></div>
    </div>
  );
}
