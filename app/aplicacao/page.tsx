import { Abertura } from "@/components/abertura";
import { meta } from "@/components/meta";
import { contato } from "@/conteudo/contato";
export const metadata = meta(
  "/aplicacao",
  "Piloto de abastecimento | Risco de falta de insumos",
  "No piloto de 60 dias, receba duas vezes por semana uma lista de insumos em risco e mensagens prontas para sua equipe cobrar os fornecedores.",
);
export default function Page() {
  return (
    <>
      <Abertura
        categoria="Aplicação Affluente  /  Piloto de 60 dias"
        pergunta="Se três pedidos atrasarem, qual fornecedor você cobra primeiro"
        resumo="Analisamos suas planilhas manualmente. Duas vezes por semana, você recebe por e-mail as prioridades e uma mensagem para enviar a cada fornecedor."
        botao="Marcar conversa de 30 min"
        destino={contato.agenda}
      >
        <small className="legendaV6">Exemplo com dados fictícios</small>
        <h2>Pedido 4501 · Conectores</h2>
        <div className="cobertura" aria-hidden="true"><span>Estoque disponível</span><span>Sem peças</span></div>
        <div className="diasV6" aria-hidden="true"><span>Dia 1</span><span>Dia 10</span><span>Dia 13</span></div>
        <p>O estoque cobre até o dia 9. A carga deve chegar no dia 13.</p>
        <div className="pedidoV6"><small className="legendaV6">O que pedir ao fornecedor</small>Antecipar 1.200 peças para o dia 10.</div>
      </Abertura>
      <section className="dark aplicacao">
        <div className="wrap tabelaV6">
          <figure>
            <h2>Três pedidos em ordem de valor em risco</h2>
            <div
              tabIndex={0}
              role="region"
              aria-label="Exemplo fictício de prioridades de compra, do maior para o menor valor em risco"
            >
              <table className="fila">
                <thead>
                  <tr>
                    <th scope="col">Insumo</th>
                    <th scope="col">R$ em risco</th>
                    <th scope="col">Estoque para</th>
                    <th scope="col">Previsão</th>
                    <th scope="col">Dias sem peças</th>
                    <th scope="col">Próxima ação</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <th scope="row">Conector USB-C</th>
                    <td>R$ 150.000</td>
                    <td>9 dias</td>
                    <td>13º dia</td>
                    <td>3</td>
                    <td>Antecipar 1.200 peças para o dia 10</td>
                  </tr>
                  <tr>
                    <th scope="row">Tela de 6,5 pol.</th>
                    <td>R$ 100.000</td>
                    <td>14 dias</td>
                    <td>17º dia</td>
                    <td>2</td>
                    <td>Pedir 600 telas para o dia 15</td>
                  </tr>
                  <tr>
                    <th scope="row">Cabo flat</th>
                    <td>R$ 50.000</td>
                    <td>21 dias</td>
                    <td>23º dia</td>
                    <td>1</td>
                    <td>Pedir 250 cabos para o dia 22</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <figcaption>
              Exemplo com dados fictícios. Compare os pedidos sem somar os
              riscos de uma mesma linha. A conta considera a entrega no início
              do dia e um custo de R$ 50.000 por dia de linha parada.
            </figcaption>
          </figure>
        </div>
      </section>
      <section className="pair correio alt">
        <div className="wrap block">
          <div>
            <span className="rotulo">Prazo prometido e chegada provável</span>
            <h2>
              Seu sistema informa quando o fornecedor prometeu entregar. Mas
              quando o material provavelmente vai chegar?
            </h2>
            <p>
              O pedido 4501 ainda aparece no sistema para o dia 10. Se a coleta
              atrasar e a nova previsão passar para o dia 13, faltam três dias
              de consumo.
            </p>
            <p>
              Com 3.600 conectores e consumo de 400 por dia, o comprador pode
              negociar a antecipação de 1.200 peças. Antes de agir, ele confere
              o prazo do transporte e as alternativas disponíveis.
            </p>
            <p>
              <strong>Exemplo com dados fictícios.</strong>
            </p>
          </div>
          <div className="amostra emailEx">
            <span className="rotulo">Exemplo de e-mail · Dados fictícios</span>
            <h3>Compras | 3 entregas para revisar hoje</h3>
            <p>De Affluente · Para Equipe de Compras</p>
            <dl>
              <div>
                <dt>4501</dt>
                <dd>Conectores · 9 dias de estoque · R$ 150.000 em risco</dd>
              </div>
              <div>
                <dt>4502</dt>
                <dd>Telas · Confirmar 600 peças até o dia 15.</dd>
              </div>
              <div>
                <dt>4503</dt>
                <dd>Cabos · Solicitar 250 peças para o dia 22.</dd>
              </div>
            </dl>
            <b>Mensagem sugerida para o pedido 4501</b>
            <blockquote>
              Bom dia. Conseguem entregar 1.200 conectores até o início do dia
              10 e os outros 6.800 no dia 13? Podem confirmar hoje os horários e
              o custo do transporte?
            </blockquote>
            <small>Confira o pedido e os prazos antes de enviar.</small>
          </div>
        </div>
      </section>
      <section className="pilot" id="piloto">
        <div className="wrap block">
          <div>
            <h2>O que você testa em 60 dias</h2>
            <p>
              Escolhemos de 50 a 200 itens críticos de uma fábrica. Antes de
              começar, você e a Affluente definem e assinam o critério que vão
              usar para avaliar o piloto.
            </p>
            <p className="regraPiloto">
              Se na conversa inicial não houver planilhas que a equipe consiga
              enviar ou um critério claro, o piloto não começa, e o motivo fica
              registrado por escrito.
            </p>
          </div>
          <ol>
            <li>
              <h3>1. Sua equipe envia os dados</h3>
              <p>
                Duas vezes por semana, o planejamento envia as planilhas de
                estoque, consumo e pedidos em aberto que já extrai do sistema de
                gestão.
              </p>
            </li>
            <li>
              <h3>2. Comparamos os prazos</h3>
              <p>
                Calculamos até quando o estoque cobre a produção e revisamos a
                previsão de entrega com base no histórico do fornecedor e nas
                condições do rio.
              </p>
            </li>
            <li>
              <h3>3. O comprador decide</h3>
              <p>
                O maior valor em risco vem primeiro na lista. O comprador
                confere a sugestão, ajusta a mensagem e decide se vai enviá-la.
              </p>
            </li>
            <li>
              <h3>4. Você confere o resultado</h3>
              <p>
                Para contar uma falta evitada, o alerta precisa chegar com pelo
                menos sete dias de antecedência. Conferimos a ação registrada, o
                saldo na data prevista e a confirmação do gestor.
              </p>
            </li>
          </ol>
          <h3 id="quem-participa">Quem participa</h3>
          <table className="ficha" aria-labelledby="quem-participa">
            <thead>
              <tr>
                <th scope="col">Quem</th>
                <th scope="col">O que faz</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <th scope="row">Gestor que decide</th>
                <td>Assina o critério antes de começar e confere o resultado</td>
              </tr>
              <tr>
                <th scope="row">Planejamento</th>
                <td>
                  Envia duas vezes por semana as planilhas de estoque, consumo e
                  pedidos em aberto
                </td>
              </tr>
              <tr>
                <th scope="row">Comprador</th>
                <td>
                  Recebe a lista, confere a sugestão e decide se envia a cobrança
                </td>
              </tr>
              <tr>
                <th scope="row">Affluente</th>
                <td>Calcula prazos e valores e prepara os textos</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>
      <section className="manual">
        <div className="wrap block">
          <div>
            <h2>Quem faz a análise no piloto?</h2>
            <p>
              A equipe da Affluente calcula os prazos e os valores em planilha e
              usa inteligência artificial para preparar os textos. Atendemos no
              máximo dois pilotos manuais ao mesmo tempo. Quando a aplicação
              estiver pronta, a migração dos dados do piloto não terá custo
              adicional.
            </p>
          </div>
        </div>
      </section>
      <section className="faq">
        <div className="wrap block">
          <h2>O que sua equipe precisa saber</h2>
          <div>
            <div>
              <h3>Já usamos um sistema de gestão. O que muda?</h3>
              <p>
                Partimos da data que o fornecedor prometeu. Se o histórico de
                entregas ou a vazante indicar um atraso, você vê quais itens
                podem acabar antes da chegada.
              </p>
            </div>
            <div>
              <h3>É preciso conectar os sistemas?</h3>
              <p>
                Não. Para o piloto, bastam as planilhas que sua equipe já gera.
                Ninguém precisa instalar programas na fábrica.
              </p>
            </div>
            <div>
              <h3>A Affluente fala com o fornecedor?</h3>
              <p>
                Seu comprador mantém o contato. Ele recebe a mensagem pronta,
                confere os dados e acompanha a resposta. Sem confirmação, o
                prazo continua pendente.
              </p>
            </div>
            <div>
              <h3>Como vocês tratam os dados da fábrica?</h3>
              <p>
                O contrato prevê sigilo e tratamento dos dados conforme a Lei
                Geral de Proteção de Dados (LGPD). Mantemos os dados de cada
                empresa separados.
              </p>
            </div>
            <div>
              <h3>E se não faltar nenhum item?</h3>
              <p>
                O relatório mostra os itens que chegaram perto de acabar e as
                decisões que sua equipe tomou. Também registra fretes de
                emergência e sobretaxas evitados que você puder confirmar.
              </p>
            </div>
            <div>
              <h3>Quanto custa o piloto?</h3>
              <p>
                O preço é apresentado na conversa. Com o custo de um dia de
                parada na sua fábrica, você pode comparar o investimento com o
                risco de uma falta.
              </p>
            </div>
          </div>
        </div>
      </section>
      <section id="conversa" className="meet alt">
        <div className="wrap block">
          <div>
            <div>
              <h2>Qual foi o último pedido que exigiu um frete aéreo?</h2>
            </div>
            <div>
              <p>
                João Paulo Costa passou pela coordenação de logística e pela
                gestão de suprimentos em Manaus. Em 30 minutos, conte a ele o
                que atrasou e quando sua equipe descobriu. Juntos, vocês avaliam
                se um aviso mais cedo teria mudado a decisão. A conversa é
                on-line.
              </p>
              <a href={contato.agenda}>Marcar conversa de 30 min</a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
