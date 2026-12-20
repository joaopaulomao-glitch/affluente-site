import { calendario } from "../../../conteudo/aulas";
export const dynamic = "force-dynamic";

export function GET() {
  const agora = Date.now();
  const estado = calendario(agora);
  return Response.json({
    ...estado,
    agora,
    sala: estado.aberta && Boolean(process.env.MEET_URL?.trim()),
  }, { headers: { "Cache-Control": "private, no-store" } });
}
