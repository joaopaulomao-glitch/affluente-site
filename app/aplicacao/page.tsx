import { Abertura } from "@/components/abertura";
import { meta } from "@/components/meta";
import { contato } from "@/conteudo/contato";
export const metadata = meta(
  "/aplicacao",
  "Aplicação em desenvolvimento",
  "A Aplicação Affluente está em desenvolvimento. Em uma conversa de 30 minutos, avalie se o piloto manual de acompanhamento de pedidos faz sentido para a sua fábrica.",
);
export default function Page() {
  return (
    <>
      <Abertura
        categoria="Aplicação Affluente / Em desenvolvimento"
        pergunta="Qual material pode acabar antes da próxima entrega"
        resumo="A Aplicação Affluente está em desenvolvimento. Hoje, acompanhamos pedidos em um piloto manual. Em 30 minutos, vamos avaliar com você se esse acompanhamento faz sentido para a sua fábrica."
        botao="Marcar conversa de 30 min"
        destino={contato.agenda}
      >
        <small className="legendaV6">Aplicação Affluente</small>
        <h2>O que o sistema vai mostrar</h2>
        <ol className="exercicioV6">
          <li>
            <b>Qual material pode faltar?</b>
            O sistema vai comparar o saldo e o consumo com a data prevista de entrega.
          </li>
          <li>
            <b>Qual pedido tratar primeiro?</b>
            A prioridade vai considerar o valor em risco, com base no custo de
            parada informado pela fábrica.
          </li>
          <li>
            <b>O que pedir ao fornecedor?</b>
            A IA vai preparar a mensagem com os dados do cálculo para o comprador
            conferir e enviar.
          </li>
        </ol>
      </Abertura>
      <section id="conversa" className="meet alt">
        <div className="wrap block">
          <div>
            <div>
              <h2>No último atraso, ainda dava tempo de agir?</h2>
            </div>
            <div>
              <p>
                Na conversa on-line, conte a João Paulo o que atrasou, quando a
                equipe soube e quanto estoque restava. Com esse exemplo, vocês
                vão avaliar se o piloto se encaixa na sua rotina. Se a prioridade
                é capacitar a equipe, <a href="/formacao">conheça a Formação</a>.
              </p>
              <a href={contato.agenda}>Marcar conversa de 30 min</a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
