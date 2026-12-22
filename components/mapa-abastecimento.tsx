// Conteúdo único para a página inicial e o guia de uso da IA.
export const mapaAbastecimento = {
  rotulo: "MAPA DO ABASTECIMENTO",
  titulo: "Onde é conta e onde é texto",
  cabecalho: ["Área", "Conta: a fórmula ou o código calcula", "Texto: a IA ajuda"],
  linhas: [
    {
      area: "Compras",
      conta: "Necessidade do MRP, data do pedido pelo lead time e atraso típico de cada fornecedor",
      texto: "Leitura de e-mails e confirmações, rascunho da cobrança e resumo do que mudou na semana",
    },
    {
      area: "PCP",
      conta: "Saldo projetado contra o plano de produção e o dia em que a linha para",
      texto: "O que muda se o plano mudar, aviso para a produção e registro das regras que só o programador conhece",
    },
    {
      area: "Estoque",
      conta: "Cobertura em dias, estoque de segurança e giro",
      texto: "Por que o item tem aquele estoque, prioridade das exceções e resposta para “quando chega?”",
    },
    {
      area: "Importação",
      conta: "Data de chegada pelo lead time, dias de trânsito e ajuste pela cota do rio",
      texto: "Leitura do status do despachante e do agente de carga, resumo da semana e aviso para quem precisa saber",
    },
  ],
} as const;

function Coluna({ tipo }: { tipo: "conta" | "texto" }) {
  const conta = tipo === "conta";
  return (
    <span className="mapaColuna">
      <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24"
        fill="none" stroke="currentColor" strokeWidth="1.8"
        strokeLinecap="round" strokeLinejoin="round">
        <path d={conta
          ? "M3 6h6m-3-3v6m9-3h6M4 15l5 5m0-5-5 5m11-4h6m-6 4h6"
          : "M4 5h16v12H9l-5 4V5Zm4 4h8m-8 4h5"} />
      </svg>
      {mapaAbastecimento.cabecalho[conta ? 1 : 2]}
    </span>
  );
}

export function MapaAbastecimento() {
  const { rotulo, titulo, cabecalho, linhas } = mapaAbastecimento;
  return (
    <section className="mapaAbastecimento alt" aria-labelledby="mapa-abastecimento">
      <div className="wrap block">
        <span className="rotulo">{rotulo}</span>
        <h2 id="mapa-abastecimento">{titulo}</h2>
        <table aria-labelledby="mapa-abastecimento">
          <thead>
            <tr>
              <th scope="col">{cabecalho[0]}</th>
              <th scope="col"><Coluna tipo="conta" /></th>
              <th scope="col"><Coluna tipo="texto" /></th>
            </tr>
          </thead>
          <tbody>
            {linhas.map(({ area, conta, texto }) => (
              <tr key={area}>
                <th scope="row">{area}</th>
                <td>
                  <span aria-hidden="true"><Coluna tipo="conta" /></span>
                  {conta}
                </td>
                <td>
                  <span aria-hidden="true"><Coluna tipo="texto" /></span>
                  {texto}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
