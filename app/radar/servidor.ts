// Apenas para as rotas do servidor. Nunca repasse parâmetros livres ao Google.
export async function consultarRadar(dados: { tipo: "radarSair"; codigo: string } |
  { tipo: "radarLer"; edicao: string }) {
  const url = process.env.PLANILHA_URL;
  const chave = process.env.PLANILHA_CHAVE;
  if (!url || !chave) throw new Error("Integração indisponível");
  const resposta = await fetch(url, {
    method: "POST", headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ ...dados, chave, ambiente: process.env.VERCEL_ENV || "development" }),
    cache: "no-store", signal: AbortSignal.timeout(15000),
  });
  if (!resposta.ok) throw new Error("Falha na consulta");
  const resultado = await resposta.json();
  if (resultado?.ok !== true) throw new Error("Pedido não confirmado");
  return resultado;
}
