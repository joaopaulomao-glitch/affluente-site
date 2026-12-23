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
  "Formação para equipes de compras, PCP, estoque e importação usarem IA com regra, sem projeto de TI e com resultado medido no dia 30. Aula grátis toda terça, às 18h.",
);
export default function Page() {
  return (
    <>
      <section className="dark inicioV6 fundoV6">
        <div className="wrap">
          <div className="capaV6">
            <div className="textoV6">
              <span className="chamadaV6">Abastecimento sem falta. · Polo Industrial de Manaus</span>
              <h1>Sua&nbsp;equipe&nbsp;usa<br />IA com regra<span>.</span></h1>
              <p>Formação para equipes de compras, PCP, estoque e importação devolverem horas à operação, sem projeto de TI e com resultado medido no dia 30.</p>
              <div className="acoesV6">
                <a className="btn" href="/aula">Quero assistir à aula gratuita <Seta /></a>
                <a className="btn secundariaV6" href="/formacao">Conhecer a Formação <Seta diagonal /></a>
              </div>
            </div>
            <Mapa />
          </div>
          <Faixa />
          <div className="faixaV6">
            <DataDestaque compacta />
            <h2>Sua equipe já usa IA. Com qual regra?</h2>
            <a className="btn" href="/aula">Quero participar <Seta /></a>
          </div>
        </div>
      </section>
      <section className="problemas">
        <div className="wrap block">
          <div>
            <span className="rotulo">Na rotina da equipe</span>
            <h2>Onde vai a semana do seu analista?</h2>
          </div>
          <div className="sinais">
            <p>
              <b>Compras</b>Abre e-mail por e-mail para achar a data nova de
              cada fornecedor e copia tudo para a planilha.
            </p>
            <p>
              <b>Planejamento</b>Exporta do sistema, cola na planilha e refaz o
              relatório toda vez que um prazo muda.
            </p>
            <p>
              <b>Gestão</b>Sabe que a equipe já usa IA por conta própria, mas
              não sabe com quais dados nem quem confere a resposta.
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
              <span>Formação Affluente</span>
              <h3>Sua equipe passa horas conferindo planilhas?</h3>
              <p>
                Você escolhe o indicador antes da primeira aula. Em 4 semanas,
                com 2 encontros na sua empresa e 4 aulas on-line, cada analista
                resolve uma tarefa real e a turma escreve a regra de uso de IA.
                No dia 30, você recebe a comparação em 1 página.
              </p>
              <a className="linkAula" href="/formacao">
                Conhecer a Formação de 16 horas <Seta />
              </a>
            </div>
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
              <span>Aplicação Affluente · Em desenvolvimento</span>
              <h3>O atraso só aparece quando o estoque acaba?</h3>
              <p>
                Um sistema que avisa qual insumo vai faltar antes que a linha
                pare. Enquanto isso, acompanhamos poucas fábricas em piloto
                feito à mão.
              </p>
              <a className="linkAula" href="/aplicacao">
                Saber mais <Seta />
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
            <h2>Sua equipe já usa IA. Com qual regra?</h2>
            <p>
              Em 30 minutos, ao vivo, veja uma equipe de compras usar IA com a
              conta na planilha e a resposta conferida.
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
