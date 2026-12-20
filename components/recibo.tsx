"use client";
import { useState, useEffect } from "react";
import { aulas, dataCurta, hora, agenda, inicio } from "@/conteudo/aulas";
import { Formulario } from "./formulario";
import { contato } from "@/conteudo/contato";
export function Recibo({ tipo }: { tipo: "aula" | "proposta" }) {
  const revisao = process.env.NEXT_PUBLIC_REVISAO === "1";
  const [finalizado, finalizar] = useState(false);
  const [recibo, set] = useState<
    { aula: string; quando: number; id: string } | null | undefined
  >(undefined);
  useEffect(() => {
    try {
      const item = JSON.parse(
        sessionStorage.getItem("recibo-" + tipo) || "null",
      );
      set(item);
      if (item?.id)
        finalizar(sessionStorage.getItem("extra-" + item.id) === "1");
    } catch {
      set(null);
    }
  }, [tipo]);
  if (recibo === undefined) return <p>Conferindo seu envio…</p>;
  if (!recibo)
    return (
      <>
        <h1>Não encontramos a confirmação nesta aba</h1>
        <p>
          Se você já preencheu e enviou o formulário,{" "}
          <a href={contato.whatsapp}>fale pelo WhatsApp</a> antes de enviar de
          novo.
        </p>
        <a href={"/" + tipo}>Voltar ao formulário</a>
      </>
    );
  const adicional =
    recibo.id && !finalizado && Date.now() - recibo.quando < 3600000 ? (
      <details className="extra">
        <summary>
          {tipo === "aula"
            ? "Contar mais sobre a equipe (opcional)"
            : "Personalizar minha proposta (opcional)"}
        </summary>
        <p>
          {tipo === "aula"
            ? "Você já está na lista. Estas respostas ajudam a preparar a aula."
            : "Seu pedido já está registrado. Para incluir a estimativa de custo, informe as horas mensais e o custo por hora nesta etapa."}
        </p>
        <Formulario tipo={tipo} anterior={recibo.id} />
      </details>
    ) : null;
  if (tipo === "proposta")
    return (
      <>
        <h1>Recebemos seu pedido de proposta.</h1>
        <p>
          {revisao
            ? "Pedido de teste registrado. Esta prévia não gera uma proposta comercial."
            : "Em até 48 horas, a Affluente envia a proposta para o e-mail que você informou."}{" "}
          Se precisar corrigir algum dado,{" "}
          <a href={contato.whatsapp}>fale com João Paulo pelo WhatsApp</a>.
        </p>
        {adicional}
      </>
    );
  const a = aulas.find((a) => a.data === recibo.aula && a.confirmada);
  if (!a)
    return (
      <>
        <h1>Cadastro recebido.</h1>
        <p>
          Próxima data em breve. Vamos avisar por e-mail assim que a aula for
          confirmada.
        </p>
        {adicional}
      </>
    );
  return (
    <>
      <h1>
        Inscrição confirmada.
        <br />
        Aula na {dataCurta(a).toLowerCase()}, às {hora(a)}.
      </h1>
      <p>
        {revisao
          ? "Inscrição de teste. Esta prévia não envia o acesso à sala."
          : recibo.quando < inicio(a) - 18 * 3600000
            ? "Você receberá o link por e-mail até " +
              dataCurta(a, -1).toLowerCase() +
              "."
            : "Se ainda não recebeu o link, peça o acesso pelo WhatsApp."}{" "}
        A aula dura 30 minutos e segue o horário de Manaus. É ao vivo, sem
        gravação.
      </p>
      <a
        className="btn"
        download={"affluente-" + a.data + ".ics"}
        href={
          "data:text/calendar;charset=utf-8," + encodeURIComponent(agenda(a))
        }
      >
        Colocar na minha agenda
      </a>
      <p>
        Quer convidar alguém da sua equipe? Compartilhe o link de inscrição{" "}
        <a href="/aula">affluente.com.br/aula</a>
      </p>
      <a href={contato.whatsapp}>Falar com João Paulo pelo WhatsApp</a>
      {adicional}
    </>
  );
}
