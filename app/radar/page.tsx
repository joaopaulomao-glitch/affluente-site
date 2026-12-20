import { meta } from "@/components/meta";
import { Formulario } from "@/components/formulario";
import { edicoes } from "@/conteudo/radar";
const edicao = edicoes[0];
export const metadata = meta(
  "/radar",
  "Radar Affluente",
  "Acompanhe o nível do Rio Negro, o frete, as importações e o câmbio. Receba por e-mail a análise mensal gratuita para quem compra insumos em Manaus.",
);
export default function Page() {
  return (
    <>
      <section className="dark radar">
        <div className="wrap hero">
          <div>
            <img
              className="signature"
              src="/radar-assinatura-escuro.svg"
              alt="Radar Affluente, boletim mensal gratuito"
            />
            <h1>
              O que pode afetar o abastecimento da sua fábrica nos próximos 30
              dias?
            </h1>
            <p>
              Todo mês, o Radar Affluente reúne dados do Rio Negro, das
              importações, do frete e do câmbio. Saiba quais prazos e custos sua
              equipe deve conferir nas compras em Manaus. É gratuito e chega por
              e-mail.
            </p>
          </div>
          <Formulario tipo="radar" />
        </div>
      </section>
      <section className="indicators">
        <div className="wrap block">
          <div>
            <span className="eyebrow">Radar Affluente · Indicadores</span>
            <h2>Edição de {edicao.mes.toLowerCase()}</h2>
            <p>
              Dados até {edicao.ate}{" "}
              {edicao.rascunho && (
                <strong className="draft">Rascunho · Dados em revisão</strong>
              )}
            </p>
          </div>
          <div className="trio">
            {edicao.dados.map(([valor, legenda, fonte, acao]) => (
              <div key={fonte}>
                <p>{valor}</p>
                <p>{legenda}</p>
                <p>
                  <b>O que conferir</b>
                </p>
                <p>{acao}</p>
                <p>Fonte: {fonte}</p>
              </div>
            ))}
          </div>
          <p className="leituraRadar">
            <strong>Na próxima cotação,</strong> pergunte à transportadora se o
            prazo considera o nível atual do rio e se o valor inclui alguma
            sobretaxa. Assim você compara as opções na mesma base.
          </p>
          {edicao.pdf && !edicao.rascunho && (
            <a href={edicao.pdf}>Ler a edição completa</a>
          )}
        </div>
      </section>
      <section className="sources alt">
        <div className="wrap block">
          <div>
            <div>
              <span className="rotulo">
                Análise de João Paulo Costa · Manaus
              </span>
              <h2>De onde vêm os números?</h2>
              <p>
                Cada indicador vem com a fonte para você conferir. João Paulo
                Costa, que atua há mais de 20 anos no Polo Industrial de Manaus,
                analisa o que mudou e quais prazos vale confirmar com os
                fornecedores.
              </p>
              <a className="linkAula" href="/aula">
                Ver a próxima aula gratuita
              </a>
              <br />
              <a className="linkAula" href="/aplicacao">
                Veja como avaliar pedidos em risco
              </a>
            </div>
            <dl>
              <div>
                <dt>Nível do rio</dt>
                <dd>Porto de Manaus, ANA e SGB</dd>
              </div>
              <div>
                <dt>Produção e faturamento do Polo</dt>
                <dd>Suframa</dd>
              </div>
              <div>
                <dt>Importações do Amazonas</dt>
                <dd>Comex Stat</dd>
              </div>
              <div>
                <dt>Sobretaxa da seca</dt>
                <dd>Antaq</dd>
              </div>
              <div>
                <dt>Frete marítimo</dt>
                <dd>Drewry</dd>
              </div>
              <div>
                <dt>Câmbio</dt>
                <dd>Banco Central</dd>
              </div>
            </dl>
          </div>
        </div>
      </section>
    </>
  );
}
