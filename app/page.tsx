import { Fundador } from "@/components/fundador";
import { meta } from "@/components/meta";
import { Exemplo } from "@/components/cenario";
import { Instrutor } from "@/components/instrutor";
import { Mapa } from "@/components/mapa";
import { MapaAbastecimento } from "@/components/mapa-abastecimento";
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
      <section className="tese" aria-labelledby="titulo-tese">
        <div className="wrap block">
          <div className="teseIntro">
            <div>
              <span className="rotulo">COMO A AFFLUENTE USA IA</span>
              <h2 id="titulo-tese">Onde a IA ajuda no abastecimento. E onde atrapalha.</h2>
            </div>
            <p>A data em que um insumo acaba é conta. Conta precisa dar o mesmo resultado toda vez, e quem faz é o código. A IA entra onde o trabalho é texto: e-mail de fornecedor, status da importação, explicação de atraso, cobrança. Ela pode ajudar a montar a planilha que calcula, mas o número sai da fórmula, não da resposta do chat.</p>
          </div>
          <div className="teseColunas">
            <div>
              <h3>Use IA para</h3>
              <ul role="list">
                <li>Ler e-mails de fornecedores e achar data nova, atraso e reajuste</li>
                <li>Resumir o status da importação que chega do despachante e do agente de carga</li>
                <li>Explicar por que um item vai faltar, na linguagem do gestor</li>
                <li>Redigir a cobrança do fornecedor e o aviso para a produção</li>
                <li>Montar o resumo da semana para a diretoria</li>
              </ul>
            </div>
            <div>
              <h3>Não use IA para</h3>
              <ul role="list">
                <li>Calcular no chat a data da falta e o saldo projetado</li>
                <li>Calcular no chat o estoque de segurança e a cobertura</li>
                <li>Rodar o MRP</li>
                <li>Somar o R$ em risco sem fórmula que se possa conferir</li>
                <li>Decidir sozinha o que comprar</li>
              </ul>
            </div>
          </div>
          <div className="teseFecho">
            <p>Na Formação, sua equipe aprende a separar as duas coisas. Na Aplicação Affluente, o código faz a conta e a IA escreve o aviso.</p>
            <a className="linkAula" href="/onde-usar">
              Leia o guia: onde usar IA no abastecimento <Seta />
            </a>
          </div>
        </div>
      </section>
      <MapaAbastecimento />
      <section className="escolha" id="na-sua-fabrica">
        <div className="wrap block">
          <span className="rotulo">E na sua fábrica?</span>
          <h2>
            Quanto tempo sua equipe leva para descobrir quais pedidos precisam
            de atenção?
          </h2>
          <div className="servicos">
            <div>
              <span className="rotulo">Formação on-line · em avaliação</span>
              <h3>Prefere que a equipe aprenda no próprio ritmo?</h3>
              <p>
                Estamos avaliando uma versão gravada da Formação para equipes.
                Deixe seu contato e avisamos se ela sair.
              </p>
              <a className="linkAula" href="#lista-espera" aria-haspopup="dialog">
                Entrar na lista de espera <Seta />
              </a>
            </div>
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
          <div className="barraServicos">
            <span>Sua equipe faz</span>
            <span className="direcaoServicos" aria-hidden="true" />
            <span>A Affluente vigia por você</span>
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
