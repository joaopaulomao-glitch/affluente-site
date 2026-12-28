import { consultarRadar } from "../servidor";
import { edicoes } from "../../../conteudo/radar";

export const dynamic = "force-dynamic";

function destino(link: unknown) {
  if (typeof link !== "string" || /[\s\\]/.test(link)) return null;
  try {
    const url = new URL(link);
    if (!["https://affluente.com.br", "https://drive.google.com"].includes(url.origin) ||
        url.username || url.password || /^\/radar\/ler\/?$/i.test(url.pathname))
      return null;
    return url.href;
  } catch { return null; }
}

// Só URLs públicas de edições liberadas, sem identificador de visitante.
const publicadas = new Map<string, string>();
const meses = "janeiro fevereiro março abril maio junho julho agosto setembro outubro novembro dezembro".split(" ");
function arquivo(id: string) {
  const [ano, mes] = id.split("-");
  return destino(edicoes.find(item => !item.rascunho &&
    item.mes.toLowerCase() === meses[Number(mes)-1] + " de " + ano)?.pdf);
}

export async function GET(req: Request) {
  const id = new URL(req.url).searchParams.get("e") ?? "";
  const headers = { "Cache-Control": "private, no-store", "Referrer-Policy": "no-referrer",
    "X-Robots-Tag": "noindex, nofollow" };
  if (!/^20\d{2}-(0[1-9]|1[0-2])$/.test(id))
    return new Response(null, { status: 404, headers });
  let pdf: string | null | undefined;
  try {
    const resultado = await consultarRadar({ tipo: "radarLer", edicao: id });
    pdf = destino(resultado.link);
    if (pdf) publicadas.set(id, pdf);
    else publicadas.delete(id);
  } catch {
    pdf = publicadas.get(id) ?? arquivo(id);
  }
  return new Response(null, { status: 302, headers: { ...headers,
    Location: pdf || "https://affluente.com.br/radar" } });
}
