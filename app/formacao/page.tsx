import { Abertura, Seta } from "@/components/abertura";
import { CincoNiveis } from "@/components/cinco-niveis";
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
      <Abertura
        categoria="Formação Affluente"
        pergunta="Quantas horas sua equipe perde em planilha toda semana"
        resumo="Em 4 semanas, cada analista aprende a usar IA com regra numa tarefa real da própria área, com João Paulo Costa, há mais de 20 anos na indústria de Manaus. No dia 30, você mede o que mudou."
        botao="Ver a aula gratuita"
        destino="/aula"
        apoio={<a href="#preco">Consultar investimento</a>}
      >
        <small className="legendaV6">Exercício de compras</small>
        <h2>Conferência de pedidos</h2>
        <ol className="exercicioV6">
          <li><b>Reunir as respostas</b>Organizar as datas enviadas pelos fornecedores.</li>
          <li><b>Conferir os prazos</b>Comparar a análise da IA com os e-mails originais.</li>
          <li><b>Definir quem cobrar</b>Separar os atrasos que podem parar a produção.</li>
        </ol>
      </Abertura>
      <div className="dark">
        <div className="wrap resumoV6">
          <div><strong>16 horas em 4 semanas</strong>De 1 a 12 pessoas da mesma empresa</div>
          <div className="atalhosV6">
            <a href="/formacao/rh">Ficha para o RH</a>
            <a href="/proposta">Pedir proposta</a>
          </div>
        </div>
      </div>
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
                "Reúna as respostas da cotação em um quadro, confira cada condição e escreva o e-mail para quem decide.",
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
      <Fundador curso />
      <section className="antes">
        <div className="wrap block dupla">
          <div>
            <span>Antes da Formação</span>
            <h3>A semana vai em planilha, e a IA é usada sem regra.</h3>
            <p>
              O analista copia dado do sistema, cobra fornecedor e refaz o
              relatório a cada mudança. Parte da equipe já usa IA em conta
              pessoal, sem ninguém conferir a resposta. E o treinamento de IA,
              quando existe, ensina a ferramenta e não muda a rotina.
            </p>
          </div>
          <div>
            <span>O que a turma pratica</span>
            <h3>Uma tarefa por analista, com método e regra escrita.</h3>
            <p>
              Cada analista refaz uma tarefa real com IA, confere as datas na
              fonte e documenta o passo a passo. A turma escreve a regra de
              uso de IA da equipe: o que pode ir para a IA, quem confere cada
              resposta e onde a conta fica na planilha.
            </p>
          </div>
        </div>
      </section>
      <section className="pair deliver alt">
        <div className="wrap block">
          <div>
            <span className="eyebrow">Relatório do dia 30</span>
            <h2>Quanto vale recuperar tempo da sua equipe?</h2>
            <p>
              Antes da primeira aula, você escolhe um indicador e registra quanto
              tempo a equipe dedica à tarefa. No dia 30, mede de novo. A Affluente
              reúne a comparação em uma página para você levar à diretoria.
            </p>
            <p>
              Você preenche dois formulários de 5 minutos. A abertura da turma e
              a apresentação dos projetos são convites. Sua presença é opcional.
            </p>
          </div>
          <div className="amostra relatorio">
            <span className="rotulo">Dia 30 · Modelo do relatório</span>
            <h3>Sua tarefa escolhida</h3>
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
                  <th scope="row">Indicador que você escolheu</th>
                  <td>Ponto de partida</td>
                  <td>Medido no dia 30</td>
                </tr>
                <tr>
                  <th scope="row">Horas por mês na tarefa</th>
                  <td>Antes da turma</td>
                  <td>No dia 30</td>
                </tr>
                <tr>
                  <th scope="row">Dez perguntas práticas</th>
                  <td>Acertos antes</td>
                  <td>Acertos depois</td>
                </tr>
              </tbody>
            </table>
            <b>Valor anual estimado do tempo recuperado</b>
            <p>Horas recuperadas por mês × custo médio da hora × 12 meses.</p>
            <small>
              A conta estima o valor do tempo disponível para outras tarefas.
              A redução de despesas depende de como a empresa usa esse tempo.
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
      <section className="entregas alt">
        <div className="wrap block">
          <span className="rotulo">Entregas da turma</span>
          <h2>O que fica na sua empresa depois da Formação</h2>
          <dl>
            <div>
              <dt>Um projeto por participante</dt>
              <dd>Uma tarefa real documentada para repetir no trabalho.</dd>
            </div>
            <div>
              <dt>Regra de uso de IA em uma página</dt>
              <dd>A equipe sabe quais dados pode usar e o que precisa conferir.</dd>
            </div>
            <div>
              <dt>Planilhas e materiais de trabalho</dt>
              <dd>
                Quadro de cotação, lista de pedidos em aberto, classificação de itens, cobertura de estoque, comparação de fornecedores, quadro de embarques e painel de riscos.
              </dd>
            </div>
            <div>
              <dt>Avaliação prática</dt>
              <dd>Você acompanha o aprendizado da equipe antes e depois da Formação.</dd>
            </div>
            <div>
              <dt>Relatório do dia 30</dt>
              <dd>Uma página para apresentar à diretoria o que mudou no indicador escolhido.</dd>
            </div>
          </dl>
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
                    Montar um quadro de cotação com três respostas de fornecedor, acompanhar os pedidos em aberto, cobrar atrasos e organizar os dados exportados do ERP.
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
      <CincoNiveis>
        <div className="esperaNiveis">
          <span>Prefere uma versão on-line para a equipe?</span>{" "}
          <a className="linkAula" href="#lista-espera" aria-haspopup="dialog">
            Entrar na lista de espera <Seta />
          </a>
        </div>
      </CincoNiveis>
      <section id="preco" className="price">
        <div className="wrap block">
          <div>
            <div>
              <h2>Investimento por turma exclusiva</h2>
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
              <a className="btn pedir" href="/proposta">
                Quero receber uma proposta <Seta />
              </a>
              <small>Por e-mail em até 48 horas, sem reunião obrigatória.</small>
            </div>
            <div>
              <p>
                <strong>A Affluente entrega</strong> 16 horas em quatro semanas,
                um projeto por participante, material, planilhas e o relatório
                do dia 30. O certificado exige ao menos 75% de presença e
                aprovação no projeto final. Quem não cumprir recebe uma declaração de participação com as horas cumpridas.
              </p>
              <p>
                <strong>A empresa fornece</strong> uma licença do Claude por
                participante e a sala dos dois encontros presenciais. Se
                preferir um local externo, incluímos a cotação na proposta.
              </p>
              <p>
                <strong>Pagamento em duas etapas.</strong> Metade na assinatura
                e metade na entrega do relatório do dia 30.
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
                Compare o investimento com o valor do tempo que pode ser
                recuperado. Use a diferença de horas por mês, multiplique pelo
                custo da hora e por 12. No dia 30, confira a estimativa com os
                dados da equipe.
              </p>
            </div>
            <div>
              <h3>E se a Formação não gerar o resultado que esperamos?</h3>
              <p>
                Antes de começar, você escolhe o que será medido. No dia 30,
                recebe a comparação entre o ponto de partida e o resultado da
                equipe, inclusive se o indicador não melhorar. A Affluente
                apresenta o que foi medido, sem promessa de ganho antes da aplicação.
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
              <h3>Podemos usar o Copilot nas aulas?</h3>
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
            <div>
              <h3>Existe treinamento de IA gratuito. Por que pagar?</h3>
              <p>
                O gratuito ensina a ferramenta. A Formação muda uma rotina da
                sua equipe, com exercícios do abastecimento em Manaus, e mede
                o resultado no dia 30.
              </p>
            </div>
            <div>
              <h3>Minha equipe já usa IA por conta própria. O que muda?</h3>
              <p>
                Esse uso passa a ter regra: conta paga pela empresa, regras de
                uso escritas pela turma e um gestor que sabe o que a equipe
                faz com a IA.
              </p>
            </div>
            <div>
              <h3>A IA vai substituir meus analistas?</h3>
              <p>
                A Formação forma analistas que entregam mais. A rotina
                continua com a pessoa: a IA tira a parte repetitiva e deixa a
                decisão pronta para ela.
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
                Do e-mail do fornecedor à cobrança pronta, com IA. Traga uma dúvida
                da sua operação.
              </p>
              <a href="/aula">Quero assistir à aula gratuita</a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
