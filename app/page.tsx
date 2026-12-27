import { contato } from "@/conteudo/contato";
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
              <span className="chamadaV6">Abastecimento sem falta. · Manaus</span>
              <h1>Sua equipe ganha tempo<span>.</span><br />Você mantém o controle<span>.</span></h1>
              <p>Em quatro semanas, sua equipe de compras, PCP, estoque e importação aprende a usar IA em tarefas reais, com regras claras e resultado medido no dia 30.</p>
              <div className="acoesV6">
                <a className="btn" href="/aula">
                  <span className="longo">Quero participar da aula gratuita</span>
                  <span className="curto">Aula gratuita</span>
                  <Seta />
                </a>
                <a className="btn secundariaV6" href="/formacao">Ver a Formação <Seta diagonal /></a>
              </div>
            </div>
            <Mapa />
          </div>
          <Faixa />
          <div className="faixaV6">
            <DataDestaque compacta />
            <h2>
              Do e-mail do fornecedor à cobrança pronta, com IA.
              <small>Veja como conferir prazos, identificar o risco de falta e preparar uma cobrança sem enviar dados da sua empresa.</small>
            </h2>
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
              <h2 id="titulo-tese">A planilha calcula.<br />A IA ajuda a escrever.<br />Sua equipe decide.</h2>
            </div>
            <p>A data de entrega e a cobertura de estoque precisam ser conferidas. A planilha mostra quando o material pode faltar. A IA ajuda a interpretar as respostas e a preparar a cobrança. A decisão fica com quem conhece a operação.</p>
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
            <p>Na aula, você acompanha cada etapa, da conferência do pedido à mensagem pronta para revisar.</p>
            <a className="linkAula" href="/aula">Ver a aula gratuita <Seta /></a>
          </div>
        </div>
      </section>
      <section className="autor">
        <div className="wrap block">
          <div className="perfil">
            <img loading="lazy" src="/joao-paulo.jpg" alt="João Paulo Costa" width="480" height="480" />
            <div>
              <span className="rotulo">Fundador da Affluente</span>
              <h2>Mais de 20 anos entre a planilha e a decisão.</h2>
              <p>
                Comecei em 2002, no planejamento e controle da produção. Já fui o responsável
                por atualizar a planilha. Hoje, lidero equipes que precisam decidir o que
                fazer com as informações que chegam até ela.
              </p>
              <p>
                Na indústria de Manaus, trabalhei com abastecimento, produção,
                importação, logística, sistemas de gestão e análise de dados.
              </p>
              <p>
                Criei a Affluente para ensinar equipes a usar inteligência artificial
                com o mesmo cuidado que uma decisão industrial exige.
              </p>
              <strong>João Paulo Costa</strong>
              <a className="linkAula" href={contato.linkedin}>
                Conheça minha trajetória no LinkedIn ↗
              </a>
            </div>
          </div>
        </div>
      </section>
      <section className="principal" id="na-sua-fabrica">
        <div className="wrap block">
          <div>
            <span className="rotulo">Formação Affluente · IA no Abastecimento</span>
            <h2>Qual tarefa da sua equipe você gostaria de mudar primeiro?</h2>
            <p>
              Em quatro semanas, cada participante refaz uma tarefa real.
              A turma escreve a regra de uso de IA e você recebe uma comparação
              dos resultados no dia 30.
            </p>
            <a className="btn" href="/formacao">Conhecer a Formação <Seta /></a>
          </div>
          <dl>
            <div>
              <dt>16 horas</dt>
              <dd>Dois encontros presenciais e quatro aulas on-line</dd>
            </div>
            <div>
              <dt>1 a 12 pessoas</dt>
              <dd>Turma exclusiva da sua empresa</dd>
            </div>
            <div>
              <dt>Um projeto por pessoa</dt>
              <dd>Uma rotina documentada para repetir no trabalho</dd>
            </div>
          </dl>
        </div>
      </section>
      <div className="mapaHome alt">
        <MapaAbastecimento />
        <div className="wrap block">
          <a className="linkAula" href="/onde-usar">
            Leia o guia: onde usar IA no abastecimento <Seta />
          </a>
        </div>
      </div>
      <section className="escolha">
        <div className="wrap block">
          <span className="rotulo">Em estudo e desenvolvimento</span>
          <h2>Outros caminhos para sua equipe</h2>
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
              <span>Aplicação · Em desenvolvimento</span>
              <h3>Suas cotações chegam pelo WhatsApp e viram planilha à mão?</h3>
              <p>
                Um sistema que vai juntar as respostas dos fornecedores em um quadro e acompanhar o pedido até a chegada. Está em desenvolvimento e começa por um piloto feito à mão.
              </p>
              <a className="linkAula" href="/aplicacao">
                Saber mais <Seta />
              </a>
            </div>
          </div>
        </div>
      </section>
      <section id="radar" className="radarHome pair alt">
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
            <h2>O fornecedor mudou a data. O que você cobra agora?</h2>
            <p>
              Veja como passar da resposta do fornecedor à cobrança revisada.
              São 30 minutos, ao vivo e sem custo.
            </p>
          </div>
          <a className="btn" href="/aula">
            Quero participar da aula <Seta />
          </a>
        </div>
      </section>
    </>
  );
}
