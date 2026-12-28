import { consultarRadar } from "../../radar/servidor";

const resposta = (status: number) => Response.json({ ok: status === 200 }, {
  status, headers: { "Cache-Control": "private, no-store", "Referrer-Policy": "no-referrer" },
});

export async function POST(req: Request) {
  if (req.headers.get("content-type")?.split(";")[0] !== "application/json" ||
      req.headers.get("sec-fetch-site") === "cross-site" ||
      Number(req.headers.get("content-length")) > 1024) return resposta(400);
  try {
    const texto = await req.text();
    if (texto.length > 1024) return resposta(400);
    const { codigo } = JSON.parse(texto);
    if (typeof codigo !== "string" || !/^[a-f0-9]{8}(-[a-f0-9]{4}){3}-[a-f0-9]{12}$/i.test(codigo))
      return resposta(200);
    await consultarRadar({ tipo: "radarSair", codigo: codigo.toLowerCase() });
    return resposta(200);
  } catch {
    return resposta(503);
  }
}
