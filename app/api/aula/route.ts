import { agenda, calendario } from "../../../conteudo/aulas";
export const dynamic = "force-dynamic";

export function GET(req?: Request) {
  const agora = Date.now();
  const estado = calendario(agora);
  return Response.json({
    ...estado,
    ...(estado.proxima && req && new URL(req.url).searchParams.get("convite") === "1"
      ? { convite: agenda(estado.proxima, agora) }
      : {}),
    agora,
    sala: estado.aberta && Boolean(process.env.MEET_URL?.trim()),
  }, { headers: { "Cache-Control": "private, no-store" } });
}
