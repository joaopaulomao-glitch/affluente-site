import { Abertura } from "@/components/abertura";
import { meta } from "@/components/meta";
import { contato } from "@/conteudo/contato";
export const metadata = meta(
  "/aplicacao",
  "Aplicação em desenvolvimento",
  "A Aplicação Affluente vai avisar qual insumo pode faltar antes que a linha pare. Está em desenvolvimento. Enquanto isso, acompanhamos poucas fábricas em piloto feito à mão.",
);
export default function Page() {
  return (
    <>
      <Abertura
        categoria="Aplicação Affluente / Em desenvolvimento"
        pergunta="Qual insumo vai faltar antes que a linha pare"
        resumo="Estamos construindo um sistema que lê as planilhas que sua equipe já tira do sistema de gestão, calcula quando cada insumo acaba e prepara a cobrança do fornecedor. A conta é feita por código e pode ser conferida. A IA só escreve os textos."
        botao="Marcar conversa de 30 min"
        destino={contato.agenda}
      >
        <small className="legendaV6">O que ela vai fazer</small>
        <h2>Em desenvolvimento</h2>
        <ol className="exercicioV6">
          <li><b>Itens em risco</b>Mostrar todo dia os itens que podem acabar antes da próxima entrega.</li>
          <li><b>Ordem por valor</b>Ordenar os pedidos pelo valor em risco, com o custo de parada que a sua fábrica informar.</li>
          <li><b>Cobrança pronta</b>Deixar pronta a mensagem para o comprador cobrar o fornecedor.</li>
        </ol>
      </Abertura>
      <section id="conversa" className="meet alt">
        <div className="wrap block">
          <div>
            <div>
              <h2>A falta de insumo é a sua dor hoje?</h2>
            </div>
            <div>
              <p>
                A Aplicação ainda não está à venda como sistema. Enquanto isso,
                acompanhamos poucas fábricas em piloto feito à mão. Em 30
                minutos, conte a João Paulo o que atrasou e quando sua equipe
                descobriu. A conversa é on-line. Sua equipe pode aprender o
                método agora, <a href="/formacao">na Formação</a>.
              </p>
              <a href={contato.agenda}>Marcar conversa de 30 min</a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
