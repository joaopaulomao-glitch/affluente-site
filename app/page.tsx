import { Fundador } from "@/components/fundador";
import { meta } from "@/components/meta";
import { Exemplo } from "@/components/cenario";
import { Instrutor } from "@/components/instrutor";
import { Mapa } from "@/components/mapa";
import { Seta } from "@/components/abertura";
import { DataDestaque, Faixa } from "@/components/data";
import { anuncio } from "@/conteudo/radar";
export const metadata = meta(
  "/",
  "Início",
  "Quanto custa descobrir um atraso tarde demais? Capacite a equipe ou identifique pedidos em risco no Polo Industrial de Manaus.",
);
export default function Page() {
  return (
    <>
      <section className="dark inicioV6 fundoV6">
        <div className="wrap">
          <div className="capaV6">
            <div className="textoV6">
              <span className="chamadaV6">Polo Industrial de Manaus</span>
              <h1>Abastecimento<br />sem falta<span>.</span></h1>
              <p>Formamos equipes e aplicamos inteligência artificial para antecipar faltas de insumos na indústria.</p>
              <div className="acoesV6">
                <a className="btn" href="/formacao">Ver a Formação <Seta /></a>
                <a className="btn secundariaV6" href="/aplicacao">Ver a Aplicação <Seta diagonal /></a>
              </div>
            </div>
            <Mapa />
          </div>
          <Faixa />
          <div className="faixaV6">
            <DataDestaque compacta />
            <h2>Entre 500 pedidos, quais podem parar a produção?</h2>
            <a className="btn" href="/aula">Quero participar <Seta /></a>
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
      <section id="aula" className="fecho dark">
        <div className="wrap block">
          <div>
            <Instrutor />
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
