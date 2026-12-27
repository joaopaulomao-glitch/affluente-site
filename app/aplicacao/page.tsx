import { Abertura } from "@/components/abertura";
import { meta } from "@/components/meta";
import { contato } from "@/conteudo/contato";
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
        resumo="A Aplicação Affluente vai reunir as respostas dos fornecedores em um quadro só e acompanhar cada pedido até a chegada. Ela está em desenvolvimento e começa por um piloto feito à mão. Em 30 minutos, vamos avaliar com você se ele serve para a sua empresa."
        botao="Marcar conversa de 30 min"
        destino={contato.agenda}
      >
        <small className="legendaV6">Aplicação Affluente</small>
        <h2>O que o sistema vai fazer</h2>
        <ol className="exercicioV6">
          <li>
            <b>Receber as respostas.</b>
            O comprador vai encaminhar o que o fornecedor mandou, em texto, foto ou PDF.
          </li>
          <li>
            <b>Montar o quadro.</b>
            Valores, frete, condições e prazo lado a lado, em Excel, com o e-mail para quem decide e um resumo para o WhatsApp.
          </li>
          <li>
            <b>Acompanhar o pedido.</b>
            Etapa, data prometida, data em que a fábrica precisa e a cobrança pronta para o comprador revisar e enviar.
          </li>
        </ol>
      </Abertura>
      <section className="entregas alt">
        <div className="wrap block">
          <h2>Começa pela cotação e cresce com o uso</h2>
          <p>Para a média indústria que compra em Manaus, em outros estados ou fora do país.</p>
          <dl>
            <div>
              <dt>Primeiro:</dt>
              <dd>Cotação de material, serviço e frete. Pedidos e follow-up, da compra local à importada.</dd>
            </div>
            <div>
              <dt>Depois, conforme o uso dos clientes:</dt>
              <dd>Cargas e importações. Inteligência de abastecimento, com estoque, consumo e nível do rio. Desempenho de fornecedores e transportadoras. Conferência de frete. Agenda e pátio.</dd>
            </div>
          </dl>
          <p>As próximas etapas ainda não têm data.</p>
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
                Na conversa on-line, conte a João Paulo quantos fornecedores responderam, como as respostas chegaram e como o quadro foi até quem decide. Com esse exemplo, vocês vão avaliar se o piloto se encaixa na sua rotina. Se a prioridade é capacitar a equipe, <a href="/formacao">conheça a Formação</a>.
              </p>
              <a href={contato.agenda}>Marcar conversa de 30 min</a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
