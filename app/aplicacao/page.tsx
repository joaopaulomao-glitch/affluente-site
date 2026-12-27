import { Abertura } from "@/components/abertura";
import { meta } from "@/components/meta";
import { contato } from "@/conteudo/contato";
import styles from "./aplicacao.module.css";

export const metadata = meta(
  "/aplicacao",
  "Aplicação em desenvolvimento",
  "A Aplicação Affluente vai juntar as cotações que chegam pelo WhatsApp e acompanhar os pedidos até a chegada. Em desenvolvimento. Marque uma conversa de 30 minutos sobre o piloto feito à mão.",
);
export default function Page() {
  return (
    <>
      <Abertura
        categoria="Aplicação Affluente / Em desenvolvimento"
        pergunta="Quanto tempo leva para juntar as cotações que chegam pelo WhatsApp"
        resumo="A Affluente vai reunir as propostas em um quadro no Excel e acompanhar cada pedido até a chegada. O primeiro piloto será manual. Em 30 minutos, vamos avaliar se ele faz sentido para a sua equipe."
        botao="Marcar conversa de 30 min"
        destino={contato.agenda}
      >
        <small className="legendaV6">Cotação · Exemplo ilustrativo</small>
        <h2 id="exemplo-cotacao">Três respostas, um só quadro</h2>
        <p className={styles.origem}>Uma por texto, outra por foto e outra em PDF.</p>
        <table className={styles.quadro} aria-labelledby="exemplo-cotacao">
          <thead>
            <tr>
              <th scope="col">Fornecedor</th>
              <th scope="col">Prazo</th>
              <th scope="col">Frete</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">A</th>
              <td>5 dias</td>
              <td>Incluso</td>
            </tr>
            <tr>
              <th scope="row">B</th>
              <td>3 dias</td>
              <td><strong>A confirmar</strong></td>
            </tr>
            <tr>
              <th scope="row">C</th>
              <td>7 dias</td>
              <td>Incluso</td>
            </tr>
          </tbody>
        </table>
        <p className={styles.leitura}>
          <strong>B tem o menor prazo.</strong> Falta confirmar o frete para comparar o custo total.
        </p>
      </Abertura>
      <section className="entregas alt">
        <div className="wrap block">
          <h2>Começa pela cotação e cresce com o uso</h2>
          <p>Para a média indústria que compra em Manaus, em outros estados ou fora do país.</p>
          <div className={styles.fases}>
            <div>
              <h3>Por onde vamos começar</h3>
              <ol className={styles.inicio}>
                <li data-modulo="01">Cotação de material, serviço e frete</li>
                <li data-modulo="02">Acompanhamento de pedidos até a chegada</li>
              </ol>
              <p>
                O comprador vai receber o quadro, um <span className={styles.email}>e-mail</span> para quem decide e um resumo para o WhatsApp.
                Depois, vai poder conferir prazos e revisar a cobrança antes de enviar.
              </p>
            </div>
            <div>
              <h3>Próximos módulos, sem data definida</h3>
              <ol start={3}>
                <li data-modulo="03">Cargas e importações</li>
                <li data-modulo="04">Inteligência de abastecimento, com estoque, consumo e nível do rio</li>
                <li data-modulo="05">Desempenho de fornecedores e transportadoras</li>
                <li data-modulo="06">Conferência de frete</li>
                <li data-modulo="07">Agenda e pátio</li>
              </ol>
            </div>
          </div>
        </div>
      </section>
      <section className="wrap block guiaConferencia">
        <h2>O que continua com a sua equipe</h2>
        <ol>
          <li>A decisão e a aprovação da compra, que seguem no seu processo e no seu ERP.</li>
          <li>A comparação de impostos. O quadro avisa que eles não foram comparados.</li>
          <li>A conferência. Nada será gravado ou enviado sem uma pessoa confirmar.</li>
        </ol>
      </section>
      <section id="conversa" className="meet alt">
        <div className="wrap block">
          <div>
            <div>
              <h2>Como foi a sua última cotação?</h2>
            </div>
            <div>
              <p>
                Em 30 minutos, você e João Paulo vão rever o caminho da última cotação, das respostas dos fornecedores até a aprovação. A ideia é identificar onde sua equipe repete trabalho e se vale testar o piloto manual. Se a prioridade é capacitar a equipe, <a href="/formacao">conheça a Formação</a>.
              </p>
              <a href={contato.agenda}>Marcar conversa de 30 min</a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
