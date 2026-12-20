import { Fundador } from "@/components/fundador";
import { meta } from "@/components/meta";
import { DataAula } from "@/components/data";
export const metadata = meta(
  "/formacao",
  "Formação Affluente: IA no Abastecimento",
  "Treine até 12 pessoas da sua empresa para ganhar tempo nas rotinas de abastecimento com inteligência artificial. Compare tempo e qualidade no dia 30.",
);
export default function Page() {
  return (
    <>
      <section className="dark formacao">
        <div className="wrap hero">
          <div>
            <img
              className="signature"
              src="/formacao-assinatura-escuro.svg"
              alt="Formação Affluente: IA no Abastecimento"
            />
            <h1>
              Sua equipe trabalha muito. Quanto desse tempo realmente gera
              resultado?
            </h1>
            <p>
              Ensine seus analistas a usar inteligência artificial (IA) para
              conferir pedidos, comparar fornecedores, acompanhar importações e
              antecipar faltas.
            </p>
            <p className="turma">
              <strong>
                16 horas em 4 semanas · 1 a 12 pessoas da mesma empresa
              </strong>
              <span>
                Cada participante desenvolve uma melhoria. No dia 30, você
                avalia o que mudou.
              </span>
            </p>
            <a className="btn" href="/aula">
              Quero assistir à aula gratuita
            </a>
            <p className="atalhos">
              <a href="#preco">Consultar investimento</a>
              <a href="/formacao/rh">Ficha para o RH</a>
              <a href="/proposta">Pedir proposta</a>
            </p>
          </div>
          <figure className="professor">
            <img
              src="/joao-paulo.jpg"
              width="360"
              height="360"
              alt="João Paulo Costa"
            />
            <figcaption>
              <strong>João Paulo Costa</strong>Fundador da Affluente e instrutor
              da turma. Mais de 20 anos em compras, planejamento, importação e
              logística no Polo Industrial de Manaus.
            </figcaption>
          </figure>
        </div>
      </section>
      <section className="changes">
        <div className="wrap block">
          <span className="rotulo">Um projeto por participante</span>
          <h2>O relatório de segunda começa com horas de trabalho na sexta?</h2>
          <p>
            Escolha uma tarefa que se repete. A turma documenta como faz hoje,
            experimenta outra forma de executar e confere o resultado antes de
            adotar a mudança.
          </p>
          <div>
            {[
              [
                "Compras",
                "Compare as condições de cada cotação e identifique o que falta confirmar com o fornecedor.",
              ],
              [
                "Planejamento",
                "Cruze os pedidos em aberto com o consumo previsto e separe os itens que exigem uma decisão.",
              ],
              [
                "Estoque",
                "Calcule quantos dias o saldo cobre e qual quantidade precisa chegar primeiro.",
              ],
              [
                "Importação",
                "Revise a previsão de chegada a Manaus quando mudar a data de embarque.",
              ],
              [
                "Logística",
                "Compare prazos e custos de transporte na mesma base, incluindo as despesas de cada proposta.",
              ],
              [
                "Gestão",
                "Monte um painel com datas de possível falta e valores em risco para a reunião da equipe.",
              ],
            ].map(([area, texto]) => (
              <div key={area}>
                <h3>{area}</h3>
                <p>{texto}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="antes">
        <div className="wrap block dupla">
          <div>
            <span>Antes da Formação</span>
            <h3>Um analista reúne as respostas de cada fornecedor.</h3>
            <p>
              Ele procura e-mails, copia datas e refaz o relatório a cada
              mudança. Quando sai de férias, outra pessoa precisa descobrir os
              critérios.
            </p>
          </div>
          <div>
            <span>O que a turma pratica</span>
            <h3>A equipe aprende a repetir e conferir a análise.</h3>
            <p>
              O analista usa IA para organizar as respostas, verifica as datas
              na fonte e registra o passo a passo. O gestor confere se algum
              atraso ficou de fora.
            </p>
          </div>
        </div>
      </section>
      <section className="pair deliver alt">
        <div className="wrap block">
          <div>
            <span className="eyebrow">Relatório do dia 30</span>
            <h2>O que mudou na rotina da sua equipe?</h2>
            <p>
              Antes da primeira aula, você escolhe um indicador e registra o
              ponto de partida. No dia 30, mede de novo. A Affluente reúne a
              comparação em uma página para você levar à diretoria.
            </p>
            <p>
              Você preenche dois formulários de 5 minutos. A abertura da turma e
              a apresentação dos projetos são convites. Sua presença é opcional.
            </p>
          </div>
          <div className="amostra relatorio">
            <span className="rotulo">Dia 30 · Dados fictícios</span>
            <h3>Conferência de pedidos</h3>
            <table>
              <thead>
                <tr>
                  <th scope="col">Indicador</th>
                  <th scope="col">Antes</th>
                  <th scope="col">Dia 30</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th scope="row">Pedidos no mês</th>
                  <td>800</td>
                  <td>800</td>
                </tr>
                <tr>
                  <th scope="row">Tempo gasto</th>
                  <td>40 h</td>
                  <td>24 h</td>
                </tr>
                <tr>
                  <th scope="row">Atrasos omitidos</th>
                  <td>5</td>
                  <td>2</td>
                </tr>
              </tbody>
            </table>
            <b>16 horas liberadas no mês</b>
            <p>
              A R$ 45 por hora, esse tempo equivale a R$ 720 de trabalho. A
              equipe pode usá-lo para negociar entregas. Ainda é preciso
              investigar os dois atrasos omitidos.
            </p>
            <small>
              Simulação sem garantia de ganho ou redução de despesas.
            </small>
          </div>
        </div>
      </section>
      <section className="pair material">
        <div className="wrap block">
          <div>
            <span className="rotulo">Material da turma</span>
            <h2>Do embarque à decisão de compra</h2>
            <p>
              Na planilha, a turma identifica o intervalo entre o fim do estoque
              e a reposição. Cada pessoa aprende a conferir a conta e documentar
              o que pedir ao fornecedor.
            </p>
            <a className="linkAula" href="/aula">
              Ver a demonstração na aula gratuita
            </a>
          </div>
          <div className="amostra">
            <span className="rotulo">
              Quadro de embarques · Exemplo fictício
            </span>
            <h3>Pedido 4501 · Conectores</h3>
            <dl>
              <div>
                <dt>Estoque</dt>
                <dd>3.600 peças, 400 por dia</dd>
              </div>
              <div>
                <dt>Promessa</dt>
                <dd>Início do dia 10</dd>
              </div>
              <div>
                <dt>Previsão</dt>
                <dd>Início do dia 13</dd>
              </div>
              <div>
                <dt>Ação</dt>
                <dd>Negociar 1.200 peças para o dia 10</dd>
              </div>
            </dl>
          </div>
        </div>
      </section>
      <section className="weeks">
        <div className="wrap block">
          <div>
            <h2>Quatro semanas de prática na sua empresa</h2>
            <p>
              São dois encontros presenciais de 6 horas e quatro aulas on-line
              de 1 hora. Entre os encontros, reserve de 20 a 30 minutos por
              semana para os exercícios com uma fábrica fictícia de
              eletroeletrônicos.
            </p>
            <ol>
              <li>
                <h3>Semana 1</h3>
                <div>
                  <strong>On-line, 1 h</strong>
                  <span>
                    Testar o acesso ao Claude e reconhecer erros da IA.
                  </span>
                </div>
                <div>
                  <strong>Presencial, 6 h</strong>
                  <span>
                    Conferir documentos, comparar cotações e cobrar pedidos a
                    partir de planilhas.
                  </span>
                </div>
              </li>
              <li>
                <h3>Semana 2</h3>
                <div>
                  <strong>On-line, 1 h</strong>
                  <span>
                    Rever a previsão de chegada de uma importação durante a
                    vazante do rio.
                  </span>
                </div>
              </li>
              <li>
                <h3>Semana 3</h3>
                <div>
                  <strong>Presencial, 6 h</strong>
                  <span>
                    Calcular a data da falta e o custo de uma parada. Montar um
                    painel para acompanhar os itens críticos.
                  </span>
                </div>
              </li>
              <li>
                <h3>Semana 4</h3>
                <div>
                  <strong>On-line, 1 h</strong>
                  <span>Tirar dúvidas do projeto de cada analista.</span>
                </div>
                <div>
                  <strong>On-line, 1 h</strong>
                  <span>
                    Apresentar os projetos e mostrar ao gestor como repetir cada
                    tarefa.
                  </span>
                </div>
              </li>
              <li>
                <h3>Dia 30</h3>
                <div>
                  <strong>Medição</strong>
                  <span>
                    Comparar o tempo da tarefa e o indicador que você escolheu
                    antes da primeira aula.
                  </span>
                </div>
              </li>
            </ol>
          </div>
        </div>
      </section>
      <section className="pair deliver alt">
        <div className="wrap block">
          <div>
            <h2>O que fica com o gestor</h2>
            <ul>
              <li>Relatório de uma página com a comparação do dia 30.</li>
              <li>Regras de uso de IA que a turma escreveu para a equipe.</li>
              <li>
                Um projeto por analista, com a rotina documentada para repetir
                no trabalho.
              </li>
            </ul>
          </div>
          <div>
            <h2>O que cada participante leva</h2>
            <ul>
              <li>
                Planilha para classificar os itens por importância, calcular
                quantos dias o estoque cobre e comparar fornecedores.
              </li>
              <li>Quadro de embarques com a previsão de chegada a Manaus.</li>
              <li>
                Painel com as datas de possível falta e os valores em risco.
              </li>
              <li>
                Certificado de 16 horas para quem tiver ao menos 75% de presença
                e aprovação no projeto final.
              </li>
            </ul>
          </div>
        </div>
      </section>
      <Fundador curso />
      <section id="preco" className="price">
        <div className="wrap block">
          <div>
            <div>
              <h2>Investimento por turma</h2>
              <p>R$ 7.500</p>
              <p>
                O investimento cobre uma turma de 1 a 12 pessoas da mesma
                empresa. Com os 12 lugares ocupados, equivale a{" "}
                <strong>R$&nbsp;625 por participante</strong>, sem licenças ou
                espaço externo.
              </p>
              <p>
                As 3 primeiras turmas de 2027 têm uma condição especial. João
                Paulo explica os detalhes na aula gratuita.
              </p>
            </div>
            <div>
              <p>
                <strong>A Affluente entrega</strong> as 16 horas de formação, o
                material de cada participante, as planilhas de exercícios, os
                certificados de quem concluir e o relatório do dia 30.
              </p>
              <p>
                <strong>A empresa fornece</strong> uma licença do Claude por
                participante e a sala dos dois encontros presenciais. Se
                preferir um local externo, incluímos a cotação na proposta.
              </p>
              <p>
                <strong>Pagamento em duas etapas.</strong> Metade na assinatura
                e metade na entrega do relatório.
              </p>
              <p>
                Precisa encaminhar para Recursos Humanos?{" "}
                <a href="/formacao/rh">Veja a ficha de uma página para o RH.</a>
              </p>
            </div>
          </div>
        </div>
      </section>
      <section className="faq alt">
        <div className="wrap block">
          <h2>Antes de contratar a Formação</h2>
          <div>
            <div>
              <h3>Como justifico o investimento à diretoria?</h3>
              <p>
                Registre o volume de trabalho, as horas e as falhas antes da
                turma. Com o relatório do dia 30, você mostra se a equipe ganhou
                tempo e manteve a qualidade.
              </p>
            </div>
            <div>
              <h3>Preciso esperar a aula gratuita?</h3>
              <p>
                Se você já conhece o programa,{" "}
                <a href="/proposta">peça uma proposta para sua empresa</a>. João
                Paulo responde por e-mail em até 48 horas.
              </p>
            </div>
            <div>
              <h3>Podemos usar o Copilot no lugar do Claude?</h3>
              <p>
                Os exercícios usam o Claude, ferramenta de IA da Anthropic. Se a
                empresa só permite o Copilot, confirme se pode liberar o Claude
                antes de contratar.
              </p>
            </div>
            <div>
              <h3>É preciso instalar algo?</h3>
              <p>
                O Claude funciona no navegador. Testamos o acesso antes da
                turma. Não conectamos a ferramenta ao sistema de gestão da
                fábrica.
              </p>
            </div>
            <div>
              <h3>Precisamos compartilhar dados da empresa?</h3>
              <p>
                Usamos uma fábrica fictícia nos exercícios. No projeto final, só
                usamos dados reais com autorização por escrito e sem informações
                pessoais.
              </p>
            </div>
            <div>
              <h3>Quem pode participar?</h3>
              <p>
                Analistas e assistentes de compras, planejamento e controle da
                produção (PCP), estoque e importação. Basta usar Excel no dia a
                dia. Ninguém precisa saber programar.
              </p>
            </div>
            <div>
              <h3>Qual é a diferença entre a aula grátis e a Formação?</h3>
              <p>
                Na aula você acompanha um exemplo. Na Formação, cada
                participante trabalha em uma tarefa da própria área e mede o
                resultado com o gestor.
              </p>
            </div>
            <div>
              <h3>A Formação é oficial da Anthropic?</h3>
              <p>
                Não. A Formação Affluente: IA no Abastecimento é independente.
                João Paulo Costa conduz as aulas e acompanha os projetos.
              </p>
            </div>
          </div>
        </div>
      </section>
      <section id="aula" className="lesson">
        <div className="wrap block">
          <div>
            <div>
              <h2>Próxima aula gratuita, ao vivo</h2>
              <DataAula />
              <p>30 minutos, on-line, no horário de Manaus. Sem gravação.</p>
            </div>
            <div>
              <p>
                Veja como separar os pedidos que exigem ação em uma base de 500
                pedidos fictícios. Traga uma dúvida da sua operação.
              </p>
              <a href="/aula">Quero assistir à aula gratuita</a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
