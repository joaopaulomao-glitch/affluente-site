import { CincoNiveis } from "@/components/cinco-niveis";
import { MapaAbastecimento } from "@/components/mapa-abastecimento";
import { meta } from "@/components/meta";

export const metadata = meta(
  "/onde-usar",
  "Onde usar IA no abastecimento. E onde não usar.",
  "Guia da Affluente para equipes de compras, PCP, estoque e importação: o que é conta, o que é texto e como conferir o que a IA devolve.",
);

const cuidados = [
  {
    titulo: "Pedir ao chat a data da falta:",
    detalhe: "a data sai de uma conta. Peça a fórmula ou a planilha que calcula.",
    icone: "M4 5h16v16H4zM8 3v4m8-4v4M4 10h16m-9 4h3v3h-3z",
  },
  {
    titulo: "Pedir estoque de segurança ou cobertura direto na resposta:",
    detalhe: "mesma regra.",
    icone: "M3 7l9-5 9 5v10l-9 5-9-5zM3 7l9 5 9-5M12 12v10M7.5 4.5l9 5",
  },
  {
    titulo: "Colar dado sensível sem regra:",
    detalhe: "cada empresa precisa definir o que pode ir para a IA.",
    icone: "M5 10h14v11H5zM8 10V7a4 4 0 0 1 8 0v3m-4 4v3",
  },
  {
    titulo: "Usar número sem conferir:",
    detalhe: "todo número que vai para o gestor passa por uma conferência.",
    icone: "M4 3h14v8M4 3v18h8M8 7h6m-6 4h3m2 6 3 3 6-7",
  },
  {
    titulo: "Deixar a IA decidir a compra:",
    detalhe: "a IA prepara, uma pessoa decide e assina.",
    icone: "M2 4h3l3 11h10l3-8H6M10 20a1 1 0 1 1-2 0 1 1 0 0 1 2 0m9 0a1 1 0 1 1-2 0 1 1 0 0 1 2 0",
  },
  {
    titulo: "Começar tudo ao mesmo tempo:",
    detalhe: "comece por um processo, com dono e meta, e só depois abra o próximo.",
    icone: "M3 5h12m-3-3 3 3-3 3M3 12h18m-3-3 3 3-3 3M3 19h9m-3-3 3 3-3 3",
  },
];

export default function Page() {
  return (
    <>
      <section className="dark fundoV6">
        <div className="wrap guiaTopo">
          <h1>Onde usar IA no abastecimento. <span>E onde não usar.</span></h1>
          <div>
            <h2 className="rotulo">A regra.</h2>
            <p><strong>Conta é código, texto é IA.</strong>{" "}
              A data em que um insumo acaba é conta, e conta precisa dar o mesmo resultado toda vez. Quando o chat faz a conta, pode devolver um número com cara de certo e errado. Quando o código faz, o resultado se repete e pode ser conferido.
            </p>
          </div>
        </div>
      </section>
      <MapaAbastecimento />
      <CincoNiveis />
      <section className="alt">
        <div className="wrap block">
          <h2>Onde não usar</h2>
          <ul className="guiaCuidados">
            {cuidados.map(({ titulo, detalhe, icone }) => (
              <li key={titulo}>
                <svg aria-hidden="true" width="25" height="25" viewBox="0 0 24 24"
                  fill="none" stroke="currentColor" strokeWidth="1.6"
                  strokeLinecap="round" strokeLinejoin="round">
                  <path d={icone} />
                </svg>
                <p><strong>{titulo}</strong> {detalhe}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <section className="wrap block guiaConferencia">
        <h2>Como conferir o que a IA devolve</h2>
        <ol>
          <li>Refaça uma das contas na mão ou na planilha.</li>
          <li>Peça a origem: de qual coluna e de qual linha veio cada número.</li>
          <li>Compare com o mês anterior: diferença grande pede explicação.</li>
        </ol>
      </section>
      <div className="wrap guiaFecho">
        <p>Na aula de terça, em 30 minutos, você vê duas rotinas do abastecimento funcionando ao vivo.</p>
        <a className="btn" href="/aula">Ver a próxima aula
          <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24"
            fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M3 12h17m-7-7 7 7-7 7" />
          </svg>
        </a>
      </div>
    </>
  );
}
