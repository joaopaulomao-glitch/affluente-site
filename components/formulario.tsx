"use client";
import { Fragment, useState, useRef, type FormEvent } from "react";
import {
  campos,
  complemento,
  validar,
  type Tipo,
  type Dados,
  type Campo,
} from "@/conteudo/campos";
import { medir } from "./medicao";
import { contato } from "@/conteudo/contato";
import { useAula } from "./data";
const emRevisao = process.env.NEXT_PUBLIC_REVISAO === "1";
const info = {
  espera: [
    "Entrar na lista",
    "Usamos seus dados para avisar sobre a Formação on-line, se ela sair.",
  ],
  aula: [
    <>
      <span className="extenso">Quero garantir minha inscrição gratuita</span>
      <span className="compacto">Garantir inscrição gratuita</span>
    </>,
    "Usamos seus dados para enviar o acesso por e-mail e falar com você sobre a aula e a Formação.",
  ],
  proposta: [
    "Quero receber uma proposta",
    "Usamos suas respostas para preparar a proposta e entrar em contato sobre o pedido.",
  ],
  radar: [
    "Quero receber o Radar gratuitamente",
    "Um e-mail por mês. Para cancelar, use o link no fim de cada edição ou responda ao boletim.",
  ],
};
export function Formulario({
  tipo,
  anterior,
}: {
  tipo: Tipo;
  anterior?: string;
}) {
  const [erros, setErros] = useState<Dados>({});
  const [status, setStatus] = useState("");
  const [semAba, setSemAba] = useState("");
  const ocupado = useRef(false),
    id = useRef("");
  const extra = !!anterior;
  const inscricao = tipo === "aula" && !extra;
  const [receberWhats, setReceberWhats] = useState(false);
  const iniciou = useRef(false);
  const estado = useAula(tipo === "aula" && !extra);
  const exibida = estado ? estado.proxima?.data || "A confirmar" : "";
  const dataInicial = useRef("");
  const lista = (extra ? complemento : campos)[tipo];
  const espera = tipo === "espera";
  const campoId = (nome: string) => espera ? "espera-" + nome : nome;
  const grupos: [string, Campo[]][] = extra
    ? [
        [
          tipo === "aula"
            ? "Sobre sua equipe"
            : "Dados para personalizar a proposta",
          lista,
        ],
      ]
    : [
        [
          espera ? "Lista de espera da Formação on-line" : tipo === "radar"
            ? "Receba o Radar por e-mail"
            : tipo === "proposta"
              ? "Quem vai receber a proposta?"
              : "Inscrição gratuita",
          lista,
        ],
      ];
  function mostrarErros(form: HTMLFormElement, e: Dados) {
    setErros(e);
    setStatus("");
    const campo = form.elements.namedItem(Object.keys(e)[0]);
    if (campo instanceof HTMLElement)
      requestAnimationFrame(() => campo.focus());
  }
  async function enviar(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (ocupado.current) return;
    const form = event.currentTarget;
    const dados = Object.fromEntries(new FormData(form)) as Dados;
    const e = validar(tipo, dados, extra);
    if (extra && !lista.some((c) => dados[c.nome]?.trim())) {
      setStatus("vazio");
      return;
    }
    if (Object.keys(e).length) return mostrarErros(form, e);
    ocupado.current = true;
    setErros({});
    setStatus("enviando");
    try {
      if (process.env.NEXT_PUBLIC_PREVIA === "1") {
        setStatus("previa");
        ocupado.current = false;
        return;
      }
      if (!id.current) id.current = crypto.randomUUID();
      let origem = "";
      try {
        origem = sessionStorage.getItem("origem") || "";
      } catch {}
      const aula = dataInicial.current || exibida;
      const r = await fetch("/api/registro", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          tipo,
          ...(espera ? { pagina: location.pathname } : {}),
          dados,
          origem,
          idEnvio: anterior || id.current,
          complementar: extra,
          aula,
        }),
        signal: AbortSignal.timeout(20000),
      });
      const resp = await r.json();
      if (resp.erros) {
        mostrarErros(form, resp.erros);
        ocupado.current = false;
        return;
      }
      if (!r.ok || resp.ok !== true) throw Error();
      if (extra) {
        setStatus("completo");
        try {
          sessionStorage.setItem("extra-" + anterior, "1");
        } catch {}
        return;
      }
      if (espera) {
        if (!emRevisao && !resp.interno) medir("envio", location.pathname);
      } else {
        medir("envio", "/" + tipo);
      }
      if (tipo === "radar" || espera) {
        setStatus("feito");
        return;
      }
      try {
        sessionStorage.setItem(
          "recibo-" + tipo,
          JSON.stringify({
            aula: resp.aula, mudou: resp.mudou, agora: resp.agora,
            quando: Date.now(), id: id.current,
          }),
        );
      } catch {
        if (tipo === "aula")
          setSemAba(resp.aula === "A confirmar" ? "Próxima data em breve." :
            (resp.mudou ? "A data mudou durante o preenchimento. " : "") +
            "Inscrição para " + resp.aula.split("-").reverse().join("/") + ".");
        setStatus("semRecibo");
        return;
      }
      location.assign(
        tipo === "aula" ? "/aula/inscricao-feita" : "/proposta/pedido-enviado",
      );
    } catch {
      setStatus("falha");
      ocupado.current = false;
    }
  }
  if (espera && status === "feito")
    return (
      <p className="esperaConfirmada" role="status" tabIndex={-1} ref={(p) => p?.focus()}>
        Pronto. Se a versão on-line sair, você recebe o aviso neste e-mail.
      </p>
    );
  if (status === "semRecibo")
    return (
      <div className="box" role="status">
        <h2>Registro recebido.</h2>
        <p>
          {tipo === "aula"
            ? semAba
            : "A proposta chega por e-mail em até 48 horas."}{" "}
          Seu navegador bloqueou a confirmação nesta aba. Não é preciso repetir
          o envio.
        </p>
      </div>
    );
  if (status === "completo")
    return (
      <p role="status">As informações complementares foram registradas.</p>
    );
  return (
    <>
      {status === "feito" ? (
        <div role="status" className="box">
          <h2>Você está na lista do Radar.</h2>
          <p>
            {emRevisao
              ? "Teste registrado. Nenhum boletim será enviado por esta prévia."
              : "A próxima edição do Radar Affluente chegará ao e-mail que você informou."}
          </p>
        </div>
      ) : (
        <form
          className={"form " + tipo}
          method="post"
          noValidate
          onSubmit={enviar}
          onChange={(e) => {
            if (!iniciou.current && !extra) {
              iniciou.current = true;
              dataInicial.current = exibida;
              if (!espera) medir("inicio", "/" + tipo);
            }
            if (status === "vazio" || status === "previa") setStatus("");
            const key = e.target.getAttribute("name") || "";
            if (erros[key]) setErros({ ...erros, [key]: "" });
          }}
        >
          <div hidden aria-hidden="true">
            <label>
              Site pessoal
              <input name="site" autoComplete="off" tabIndex={-1} />
            </label>
          </div>
          {emRevisao && !extra && (
            <p className="avisoRevisao">
              <strong>Prévia de teste.</strong> Os dados são gravados. Use
              apenas dados fictícios. O envio de e-mails externos está
              desativado.
            </p>
          )}
          {grupos.map(([titulo, grupo]) => (
            <fieldset key={titulo}>
              {espera ? <legend className="sr-only">{titulo}</legend> : <legend>{titulo}</legend>}
              <div className="fields">
                {grupo.map(
                  ({
                    nome,
                    titulo,
                    largo,
                    opcoes,
                    opcional,
                    exemplo,
                    auto,
                  }) => {
                    const telefoneAula = inscricao && nome === "whatsapp";
                    const aceite = telefoneAula && (
                      <label className="wide aceite">
                        <input
                          type="checkbox"
                          name="aceitaWhatsapp"
                          value="sim"
                          checked={receberWhats}
                          onChange={(e) => {
                            setReceberWhats(e.target.checked);
                            setErros((atuais) => ({ ...atuais, whatsapp: "" }));
                          }}
                        />
                        Quero receber o link e o lembrete pelo WhatsApp.
                      </label>
                    );
                    if (telefoneAula && !receberWhats)
                      return <Fragment key={nome}>{aceite}</Fragment>;
                    const props = {
                      id: campoId(nome),
                      name: nome,
                      required: telefoneAula || !opcional,
                      "aria-invalid": Boolean(erros[nome]),
                      "aria-describedby": erros[nome]
                        ? campoId(nome) + "-erro"
                        : undefined,
                    };
                    if (espera && nome === "aceitaAviso")
                      return (
                        <div className="wide" key={nome}>
                          <label className="aceite">
                            <input {...props} type="checkbox" value="sim" />
                            {titulo}
                          </label>
                          {erros[nome] && (
                            <span id={campoId(nome) + "-erro"} className="error">{erros[nome]}</span>
                          )}
                        </div>
                      );
                    return (
                      <Fragment key={nome}>
                        {aceite}
                        <div className={largo ? "wide" : ""}>
                          <label htmlFor={campoId(nome)}>
                            {titulo}
                            {opcional && !telefoneAula && <small> (opcional)</small>}
                          </label>
                          {opcoes ? (
                            <select {...props} defaultValue="">
                              <option disabled value="">
                                Selecione uma opção
                              </option>
                              {opcoes.map((x) => (
                                <option key={x}>{x}</option>
                              ))}
                            </select>
                          ) : (
                            <input
                              {...props}
                              autoComplete={auto || "off"}
                              type={
                                nome === "email"
                                  ? "email"
                                  : nome === "whatsapp"
                                    ? "tel"
                                    : "text"
                              }
                              placeholder={exemplo}
                              inputMode={
                                ["horas", "custo"].includes(nome)
                                  ? "decimal"
                                  : undefined
                              }
                              maxLength={250}
                            />
                          )}
                          {erros[nome] && (
                            <span id={campoId(nome) + "-erro"} className="error">
                              {erros[nome]}
                            </span>
                          )}
                        </div>
                      </Fragment>
                    );
                  },
                )}
              </div>
              {tipo === "proposta" && grupo.some((c) => c.nome === "custo") && (
                <p className="ajudaCusto">
                  Some as horas de todas as pessoas que fazem a tarefa. Para o
                  custo por hora, use uma estimativa da empresa. Se precisar de
                  ajuda, <a href={contato.whatsapp}>fale com João Paulo</a>.
                </p>
              )}
            </fieldset>
          ))}
          <button type="submit" disabled={status === "enviando"}>
            {status === "enviando"
              ? "Enviando…"
              : extra
                ? "Enviar informações opcionais"
                : info[tipo][0]}
          </button>
          {inscricao && estado?.proxima && (
            <p className="acesso">
              Você recebe por e-mail o link e o convite para adicionar a aula à agenda.
            </p>
          )}
          {status === "vazio" && (
            <p role="alert" className="error">
              Preencha pelo menos um campo ou feche esta etapa opcional.
            </p>
          )}
          {status === "previa" && (
            <p role="status" className="fine">
              Campos conferidos na prévia. Nenhum dado foi enviado.
            </p>
          )}
          {status === "falha" && (
            <p role="alert" className="error">
              Não conseguimos registrar agora. Tente de novo ou{" "}
              <a href={contato.whatsapp}>fale pelo WhatsApp</a>.
            </p>
          )}
          <p className="fine">
            {extra
              ? "Essas informações ficam vinculadas ao envio inicial."
              : info[tipo][1]}{" "}
            <a href="/privacidade">Como cuidamos dos seus dados</a>
          </p>
          {process.env.NEXT_PUBLIC_PREVIA === "1" && (
            <p className="fine">
              <strong>Prévia privada.</strong> Use apenas dados fictícios. Esta
              versão não registra envios.
            </p>
          )}
        </form>
      )}
      {process.env.NEXT_PUBLIC_PREVIA === "1" && !espera && tipo !== "radar" && !extra && (
        <details className="extra ensaio">
          <summary>Prévia da etapa opcional</summary>
          <p>
            Na versão oficial, esta etapa aparece após o registro. Este teste
            não grava respostas.
          </p>
          <Formulario tipo={tipo} anterior="previa" />
        </details>
      )}
    </>
  );
}
