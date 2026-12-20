import { Fundador } from "@/components/fundador";
import { meta } from "@/components/meta";
import { Exemplo } from "@/components/cenario";
import { Instrutor } from "@/components/instrutor";
import { DataAula } from "@/components/data";
import { anuncio } from "@/conteudo/radar";
export const metadata = meta(
  "/",
  "Início",
  "Quanto custa descobrir um atraso tarde demais? Capacite a equipe ou identifique pedidos em risco no Polo Industrial de Manaus.",
);
export default function Page() {
  return (
    <>
      <section className="dark home">
        <picture>
          <source
            media="(max-width: 740px)"
            srcSet="/terminal-manaus-mobile.webp"
          />
          <img
            className="rio"
            src="/terminal-manaus.webp"
            width="1902"
            height="827"
            fetchPriority="high"
            alt="Ilustração de um terminal fluvial moderno com navio de contêineres, guindastes e caminhões ao pôr do sol"
          />
        </picture>
        <div className="wrap hero">
          <span className="local">Polo Industrial de Manaus</span>
          <h1>
            Quanto custa <br />
            descobrir um atraso <span>tarde demais?</span>
          </h1>
          <p>
            Uma linha parada ou um frete aéreo inesperado podem começar com uma
            informação que ninguém percebeu a tempo.
          </p>
          <p className="apoio">
            A Affluente combina experiência industrial e inteligência artificial
            para ajudar sua equipe a antecipar problemas e decidir como agir.
          </p>
          <div className="portas">
            <a className="btn" href="/formacao">
              Quero capacitar minha equipe <Seta />
            </a>
            <a className="btn" href="/aplicacao">
              Quero antecipar faltas <Seta />
            </a>
          </div>
        </div>
      </section>
      <section className="problemas">
        <div className="wrap block">
          <div>
            <span className="rotulo">Na rotina da fábrica</span>
            <h2>O pedido está no prazo. Mas a carga já saiu?</h2>
          </div>
          <div className="sinais">
            <p>
              <b>Compras</b>O fornecedor confirma que o material ficou pronto. A
              coleta ainda depende de alguém chamar a transportadora.
            </p>
            <p>
              <b>Planejamento</b>A data antiga continua no sistema. A produção
              conta com uma entrega que pode chegar tarde.
            </p>
            <p>
              <b>Gestão</b>Quando o atraso aparece na reunião, sobra pouco tempo
              para negociar uma entrega parcial.
            </p>
          </div>
        </div>
      </section>
      <Exemplo />
      <section className="escolha">
        <div className="wrap block">
          <span className="rotulo">E na sua fábrica?</span>
          <h2>
            Quanto tempo sua equipe leva para descobrir quais pedidos precisam
            de atenção?
          </h2>
          <div className="dupla">
            <div>
              <span>Formação Affluente</span>
              <h3>Sua equipe passa horas conferindo planilhas?</h3>
              <p>
                Em quatro semanas, cada analista aprende a usar inteligência
                artificial em uma tarefa da própria área. No dia 30, você
                compara o tempo e a qualidade do trabalho.
              </p>
              <a className="linkAula" href="/formacao">
                Conhecer a Formação de 16 horas <Seta />
              </a>
            </div>
            <div>
              <span>Aplicação Affluente</span>
              <h3>O atraso só aparece quando o estoque acaba?</h3>
              <p>
                No piloto de 60 dias, analisamos suas planilhas e enviamos duas
                vezes por semana os itens em risco, o impacto de uma parada e o
                que pedir ao fornecedor.
              </p>
              <a className="linkAula" href="/aplicacao">
                Entender como funciona o piloto <Seta />
              </a>
            </div>
          </div>
        </div>
      </section>
      <Fundador />
      <section className="convite" id="aula">
        <div className="wrap">
          <Instrutor />
          <div className="quando">
            <span>Aula grátis ao vivo · 30 min</span>
            <DataAula />
            <small>Horário de Manaus</small>
          </div>
          <a className="btn" href="/aula">
            Quero participar da aula gratuita <Seta />
          </a>
        </div>
      </section>

      <section id="radar" className="radarHome pair">
        <div className="wrap block">
          <div>
            <h2>O que pode afetar suas compras nos próximos 30 dias?</h2>
            <p>
              Todo mês, o Radar Affluente mostra como o nível do rio, o frete e
              o câmbio afetam as compras em Manaus. Receba o boletim gratuito
              por e-mail, com a fonte de cada dado. {anuncio}
            </p>
            <a href="/radar">Quero receber o Radar gratuitamente</a>
          </div>
          <dl>
            <div>
              <dt>Nível do Rio Negro</dt>
              <dd>ANA e SGB</dd>
            </div>
            <div>
              <dt>Importações do Amazonas</dt>
              <dd>Comex Stat</dd>
            </div>
            <div>
              <dt>Produção do Polo</dt>
              <dd>Suframa</dd>
            </div>
            <div>
              <dt>Frete marítimo e câmbio</dt>
              <dd>Drewry e Banco Central</dd>
            </div>
          </dl>
        </div>
      </section>
      <section className="fecho dark">
        <div className="wrap block">
          <div>
            <span className="local">Aula gratuita · 30 min</span>
            <h2>Entre 500 pedidos, quais podem parar a produção?</h2>
            <p>
              Veja João Paulo analisar uma base fictícia ao vivo e preparar a
              cobrança ao fornecedor.
            </p>
          </div>
          <a className="btn" href="/aula">
            Ver a próxima aula <Seta />
          </a>
        </div>
      </section>
    </>
  );
}
function Seta() {
  return (
    <svg
      aria-hidden="true"
      width="19"
      height="19"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M4 12h16M13 5l7 7-7 7" />
    </svg>
  );
}
