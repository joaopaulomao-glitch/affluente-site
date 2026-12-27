import type { ReactNode } from "react";

// Conteúdo compartilhado pelo guia e pela Formação.
export const cincoNiveis = {
  rotulo: "O QUE SUA EQUIPE APRENDE",
  titulo: "Cinco níveis, do pedido simples à rotina que roda sozinha",
  cabecalho: ["Nível", "O que é", "Exemplo no abastecimento", "Onde aprende"],
  linhas: [
    [
      "1. Pedir e conferir",
      "Pedir com contexto e conferir o que volta",
      "Montar o quadro de uma cotação com três respostas de fornecedor",
      "Na Formação",
    ],
    [
      "2. Trabalhar com o dado do ERP",
      "Usar a exportação do ERP sem depender da TI, com a conta na fórmula e não na resposta do chat",
      "Montar a planilha que calcula a cobertura dos itens críticos",
      "Na Formação",
    ],
    [
      "3. Painéis",
      "Uma página que a equipe abre e atualiza",
      "Painel de cobertura dos itens críticos",
      "Na Formação",
    ],
    [
      "4. Rotinas que rodam sozinhas",
      "A mesma tarefa no horário certo, sem alguém pedir",
      "Relatório de importação toda segunda de manhã",
      "Na Formação",
    ],
    [
      "5. Cotação e pedidos em um só lugar",
      "Respostas reunidas, com histórico e acompanhamento da equipe toda",
      "Quadro de cotação e cobrança dos pedidos atrasados",
      "Na Aplicação Affluente",
    ],
  ],
  fecho: "Os níveis 1 a 4 sua equipe aprende na Formação, sem depender da TI. O nível 5 é a Aplicação Affluente, em desenvolvimento.",
} as const;

export function CincoNiveis({ children }: { children?: ReactNode }) {
  const { rotulo, titulo, cabecalho, linhas, fecho } = cincoNiveis;
  return (
    <section className="niveis" aria-labelledby="cinco-niveis">
      <div className="wrap block">
        <span className="rotulo">{rotulo}</span>
        <h2 id="cinco-niveis">{titulo}</h2>
        <table aria-labelledby="cinco-niveis">
          <thead>
            <tr>
              {cabecalho.map((coluna) => <th key={coluna} scope="col">{coluna}</th>)}
            </tr>
          </thead>
          <tbody>
            {linhas.map(([nivel, ...dados]) => (
              <tr key={nivel}>
                <th scope="row">{nivel}</th>
                {dados.map((valor, i) => (
                  <td key={cabecalho[i + 1]}>
                    <span aria-hidden="true">{cabecalho[i + 1]}</span>
                    {valor}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
        <p>{fecho}</p>
        {children}
      </div>
    </section>
  );
}
