import {
  campos,
  complemento,
  tipos,
  validar,
  type Tipo,
  type Dados,
} from "../../../conteudo/campos";
import { agenda, proxima } from "../../../conteudo/aulas";
const json = (body: object, status = 200) =>
  Response.json(body, { status, headers: { "Cache-Control": "no-store" } });
export async function POST(req: Request) {
  try {
    if (
      !req.headers.get("content-type")?.includes("application/json") ||
      Number(req.headers.get("content-length")) > 16000
    )
      return json({ ok: false }, 400);
    const raw = await req.text();
    if (raw.length > 16000) return json({ ok: false }, 400);
    const evento = JSON.parse(raw).evento;
    if (evento) {
      if (process.env.VERCEL_ENV === "preview") return json({ ok: true });
      const url = process.env.PLANILHA_URL,
        chave = process.env.PLANILHA_CHAVE;
      if (
        process.env.NEXT_PUBLIC_MEDIR !== "1" ||
        !url ||
        !chave ||
        !["visita", "agenda", "inicio", "envio"].includes(evento.nome) ||
        ![
          "/",
          "/formacao",
          "/formacao/rh",
          "/aplicacao",
          "/aula",
          "/radar",
          "/onde-usar",
          "/proposta",
          "/privacidade",
        ].includes(evento.pagina)
      )
        return json({ ok: false }, 400);
      await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          chave,
          tipo: "contagem",
          evento: evento.nome,
          pagina: evento.pagina,
        }),
        signal: AbortSignal.timeout(9000),
      });
      return json({ ok: true });
    }
    const {
      idEnvio,
      complementar = false,
      dados,
      tipo,
      origem,
      pagina,
      aula,
    }: {
      idEnvio: string;
      complementar?: boolean;
      dados: Dados;
      tipo: Tipo;
      origem: string;
      pagina?: string;
      aula: string;
    } = JSON.parse(raw);
    if (
      !tipos.includes(tipo) ||
      typeof complementar !== "boolean" ||
      (complementar && (tipo === "radar" || tipo === "espera")) ||
      (tipo === "espera" && pagina !== "/" && pagina !== "/formacao") ||
      !dados ||
      dados.site ||
      typeof idEnvio !== "string" ||
      !/^[a-f0-9]{8}(-[a-f0-9]{4}){3}-[a-f0-9]{12}$/i.test(idEnvio)
    )
      return json({ ok: false }, 400);
    const erros = validar(tipo, dados, complementar);
    if (Object.keys(erros).length) return json({ ok: false, erros }, 422);
    const inscricao = !complementar && tipo === "aula";
    const agora = Date.now();
    const sessao = inscricao ? proxima(agora) : null;
    // A data vista no formulário serve apenas para avisar se houve uma troca.
    const data = sessao?.data || "A confirmar";
    const url = process.env.PLANILHA_URL,
      chave = process.env.PLANILHA_CHAVE;
    if (!url || !chave) return json({ ok: false }, 503);
    const limpos = Object.fromEntries(
      (complementar ? complemento : campos)[tipo].map(({ nome }) => [
        nome,
        typeof dados[nome] === "string" ? dados[nome].trim() : "",
      ]),
    );
    // Não encaminhar um telefone residual ou enviado sem autorização.
    if (inscricao && dados.aceitaWhatsapp !== "sim") limpos.whatsapp = "";
    if (complementar && !Object.values(limpos).some(Boolean))
      return json({ ok: false }, 422);
    const campanha: Dados = {};
    try {
      const p = JSON.parse(origem);
      for (const k of ["utm_source", "utm_medium", "utm_campaign"])
        if (typeof p[k] === "string") campanha[k] = p[k].slice(0, 120);
    } catch {}
    const payload = {
      chave,
      tipo,
      complementar,
      idEnvio,
      enviadoEm: new Date(agora).toISOString(),
      pagina: tipo === "espera" ? pagina : "/" + tipo,
      origem: JSON.stringify(campanha),
      ...limpos,
      // Nunca aceitar o ambiente, a data do convite ou o corpo do e-mail do cliente.
      ambiente: process.env.VERCEL_ENV || "development",
      ...(sessao ? { horaAula: sessao.hora, convite: agenda(sessao) } : {}),
      ...(inscricao ? {
        aula: data,
        aceitaWhatsapp: dados.aceitaWhatsapp === "sim" ? "sim" : "não",
      } : {}),
    };
    const r = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
      cache: "no-store",
      signal: AbortSignal.timeout(15000),
    });
    if (!r.ok || (await r.json())?.ok !== true) return json({ ok: false }, 502);
    if (inscricao)
      return json({ ok: true, aula: data, mudou: Boolean(aula && aula !== data), agora });
    if (tipo === "espera") {
      const interno = payload.ambiente !== "production" ||
        [...Object.values(limpos), ...Object.values(campanha)].some((v) => /TESTE\s+INTERNO/i.test(v));
      return json({ ok: true, interno });
    }
    return json({ ok: true });
  } catch {
    return json({ ok: false }, 503);
  }
}
