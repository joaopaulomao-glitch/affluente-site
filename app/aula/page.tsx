import { Instrutor } from "@/components/instrutor";
import { meta } from "@/components/meta";
import { DataAula, Repeticao } from "@/components/data";
import { Formulario } from "@/components/formulario";
export const metadata = meta(
  "/aula",
  "Aula gratuita | 500 pedidos em aberto",
  "Em 30 minutos, veja como identificar faltas em 500 pedidos fictícios e usar inteligência artificial para preparar a cobrança ao fornecedor.",
);
export default function Page() {
  return (
    <>
      <section className="dark aula">
        <div className="wrap hero">
          <div>
            <span className="local">Aula grátis ao vivo · 30 min</span>
            <h1>
              Entre <span>500 pedidos</span> em aberto, quais podem parar sua
              fábrica?
            </h1>
            <p>
              Em 30 minutos, veja como encontrar os itens que vão faltar,
              definir prioridades e usar inteligência artificial para preparar a
              cobrança ao fornecedor.
            </p>
            <small className="exemploAviso">
              Demonstração com dados fictícios. Você não precisa enviar arquivos
              da empresa.
            </small>
            <div>
              <DataAula />
              <p>Horário de Manaus · On-line · Sem gravação</p>
              <Repeticao />
            </div>
            <a className="btn irInscricao" href="#inscricao">
              Quero participar da aula gratuita
            </a>
            <Instrutor />
          </div>
          <div id="inscricao" tabIndex={-1}>
            <Formulario tipo="aula" />
          </div>
        </div>
      </section>
      <section className="routines">
        <div className="wrap block">
          <div>
            <div>
              <h2>
                Um dos 500 pedidos precisa chegar antes. Quanto antecipar?
              </h2>
              <p>
                A entrega estava prevista para o dia 10. O estoque cobre o dia 9
                inteiro. Se a carga chegar no início do dia 13, a linha fica sem
                peças nos dias 10, 11 e 12.
              </p>
              <dl>
                <div>
                  <dt>3.600 peças ÷ 400 por dia</dt>
                  <dd>9 dias</dd>
                </div>
                <div>
                  <dt>3 dias × 400 por dia</dt>
                  <dd>1.200 peças</dd>
                </div>
                <div>
                  <dt>3 dias de parada a R$ 50.000 por dia</dt>
                  <dd>R$ 150.000</dd>
                </div>
              </dl>
            </div>
            <div>
              <h2>O que pedir ao fornecedor?</h2>
              <p>
                Das 8.000 peças do pedido, só 1.200 precisam chegar antes. Na
                aula, João Paulo mostra como preparar e conferir uma mensagem
                como esta.
              </p>
              <blockquote>
                Bom dia. A entrega do pedido 4501 passou para o dia 13. Nosso
                estoque cobre a produção até o dia 9. Conseguem entregar 1.200
                conectores até o início do dia 10 e manter o restante para o dia
                13? Podem confirmar hoje?
              </blockquote>
            </div>
            <p>
              Dados fictícios da Indústria Exemplo. Os R$ 150.000 representam o
              custo estimado se a linha ficar parada durante os três dias.
            </p>
          </div>
        </div>
      </section>
      <section className="program alt">
        <div className="wrap block">
          <h2>Como vamos usar os 30 minutos</h2>
          <ol>
            <li>
              <div>5 min</div>
              <div>
                <strong>O prazo que mudou</strong>
                <span>
                  Onde procurar a primeira pista de que o estoque vai acabar.
                </span>
              </div>
            </li>
            <li>
              <div>15 min</div>
              <div>
                <strong>Dos 500 pedidos à cobrança</strong>
                <span>
                  João Paulo filtra os riscos, simula um atraso e confere as
                  quantidades antes de redigir a mensagem com o Claude, uma
                  ferramenta de inteligência artificial.
                </span>
              </div>
            </li>
            <li>
              <div>5 min</div>
              <div>
                <strong>A turma da sua empresa</strong>
                <span>
                  O que a equipe pratica, quanto custa e qual é a condição das
                  primeiras turmas.
                </span>
              </div>
            </li>
            <li>
              <div>5 min</div>
              <div>
                <strong>Suas perguntas</strong>
                <span>
                  Tire dúvidas sobre sua operação e veja como pedir uma
                  proposta.
                </span>
              </div>
            </li>
          </ol>
        </div>
      </section>
      <section className="pair audience">
        <div className="wrap block">
          <div>
            <h2>Esta aula é para quem lidera a equipe</h2>
            <ul>
              <li>
                Você responde por compras, abastecimento, importação ou
                planejamento e controle da produção (PCP).
              </li>
              <li>
                Sua equipe confere pedidos em planilhas e cobra prazos de vários
                fornecedores.
              </li>
              <li>
                Você quer definir que dados a equipe pode usar com inteligência
                artificial e o que precisa conferir.
              </li>
            </ul>
          </div>
          <div>
            <div>
              <h2>Traga uma dúvida da sua rotina</h2>
              <p>
                Você acompanha a demonstração sem enviar dados da fábrica. No
                fim, conheça a Formação Affluente: IA no Abastecimento,
                exclusiva para turmas da mesma empresa.
              </p>
              <a href="#inscricao" className="btn">
                Quero participar da aula gratuita
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
