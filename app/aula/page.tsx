import { Abertura } from "@/components/abertura";
import { Instrutor } from "@/components/instrutor";
import { meta } from "@/components/meta";
import { DataDestaque, Faixa, Repeticao } from "@/components/data";
import { Formulario } from "@/components/formulario";

export const metadata = meta(
  "/aula",
  "Aula gratuita | Como cobrar fornecedores com IA",
  "Em 30 minutos, ao vivo, veja uma equipe de compras usar IA para ler as respostas dos fornecedores e preparar a cobrança, com a conta na planilha e conferida antes de enviar.",
);
export default function Page() {
  return (
    <>
      <Abertura
        categoria="Aula gratuita ao vivo · Abastecimento industrial"
        pergunta="Como cobrar fornecedores em menos tempo, sem confiar de olhos fechados na IA"
        resumo="Em 30 minutos, João Paulo Costa mostra como transformar respostas de fornecedores em uma lista de prioridades e preparar uma cobrança com as informações conferidas."
        botao="Quero participar da aula gratuita"
        destino="#inscricao"
        dataAntesDoBotao
      >
        <Faixa />
        <DataDestaque />
      </Abertura>
      <section className="dark aula">
        <div className="wrap hero inscricaoV6">
          <div>
            <h2>O que você vai aprender em 30 minutos</h2>
            <ol className="aprende">
              <li>Como localizar mudanças de prazo nas respostas dos fornecedores.</li>
              <li>Como calcular quanto material precisa chegar antes.</li>
              <li>Como preparar uma cobrança com IA e revisar a mensagem antes de enviar.</li>
              <li>Como definir o que sua equipe pode ou não fazer com IA.</li>
            </ol>
            <p>Demonstração com uma fábrica fictícia. Você não precisa enviar dados da sua empresa.</p>
            <Repeticao />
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
                O fornecedor atrasou. Quanto antecipar?
              </h2>
              <p>
                A entrega estava prevista para o início do dia 10, e o estoque
                cobre até o fim do dia 9. Se a carga chegar no início do dia
                13, a linha fica sem peças nos dias 10, 11 e 12.
              </p>
              <dl>
                <div>
                  <dt>3.600 peças ÷ 400 por dia</dt>
                  <dd>9 dias de estoque</dd>
                </div>
                <div>
                  <dt>Chegada no dia 13</dt>
                  <dd>3 dias sem peça</dd>
                </div>
                <div>
                  <dt>3 dias × 400 por dia</dt>
                  <dd>1.200 peças para antecipar</dd>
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
              Dados fictícios da Indústria Exemplo, a fábrica usada nos
              exercícios.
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
                <strong>Onde a IA ajuda e onde atrapalha</strong>
                <span>
                  Como separar cálculo, texto e decisão e definir uma regra para a equipe.
                </span>
              </div>
            </li>
            <li>
              <div>15 min</div>
              <div>
                <strong>Do e-mail do fornecedor à cobrança</strong>
                <span>
                  João Paulo lê as respostas com o Claude, confere as datas na
                  fonte, faz a conta na planilha e prepara a cobrança.
                </span>
              </div>
            </li>
            <li>
              <div>5 min</div>
              <div>
                <strong>A turma da sua empresa</strong>
                <span>
                  O que a equipe pratica, a regra de uso de IA, quanto custa e
                  a condição das primeiras turmas.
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
