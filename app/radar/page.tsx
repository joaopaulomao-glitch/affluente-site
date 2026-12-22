import { meta } from "@/components/meta";
import { Formulario } from "@/components/formulario";
import { Abertura } from "@/components/abertura";
export const metadata = meta(
  "/radar",
  "Radar Affluente",
  "Acompanhe o nível do Rio Negro, o frete, as importações e o câmbio. Receba por e-mail a análise mensal gratuita para quem compra insumos em Manaus.",
);
export default function Page() {
  return (
    <>
      <Abertura
        categoria="Radar Affluente"
        pergunta="O que pode afetar suas compras nos próximos 30 dias"
        resumo="Todo mês, acompanhe o nível do Rio Negro, o frete, as importações e o câmbio. Veja quais prazos e custos conferir nas compras em Manaus."
        botao="Receber o Radar grátis"
        destino="#receber"
      >
        <small className="legendaV6">Boletim mensal gratuito</small>
        <h2>A primeira edição chega por <span className="whitespace-nowrap">e-mail</span> em <time dateTime="2027-01-05">05/01/2027</time>.</h2>
        <div className="pedidoV6">
          <small className="legendaV6">Abastecimento em Manaus</small>
          <a href="#fontes">Conhecer as fontes do Radar</a>
        </div>
      </Abertura>
      <section className="dark radar">
        <div className="wrap hero inscricaoV6">
          <div>
            <h2>Receba o Radar Affluente</h2>
            <p>Uma edição por mês, com a análise de João Paulo Costa e as fontes de cada indicador.</p>
          </div>
          <div id="receber" tabIndex={-1}>
            <Formulario tipo="radar" />
          </div>
        </div>
      </section>
      <section className="sources alt" id="fontes">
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
