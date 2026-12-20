import { contato } from "@/conteudo/contato";
export function Fundador({ curso = false }: { curso?: boolean }) {
  return (
    <section className={"autor " + (curso ? "docente" : "")}>
      <div className="wrap block">
        <div className="perfil">
          {!curso && (
            <img
              loading="lazy"
              src="/joao-paulo.jpg"
              alt="João Paulo Costa"
              width="480"
              height="480"
            />
          )}
          <div>
            <span className="rotulo">
              {curso ? "Quem acompanha os projetos" : "Fundador da Affluente"}
            </span>
            <h2>
              {curso
                ? "O que eu confiro antes de confiar em uma análise"
                : "Comecei no planejamento da produção. Hoje, gerencio uma operação industrial."}
            </h2>
            {curso ? (
              <>
                <p>
                  Quando um relatório aponta que a fábrica vai parar, eu volto
                  ao pedido. A data é de saída ou de chegada? O material já foi
                  coletado? O estoque está livre para uso?
                </p>
                <p>
                  É esse cuidado que ensino à turma. Ao longo de mais de 20 anos
                  na indústria de Manaus, passei pela programação da produção,
                  coordenei a logística e liderei equipes de abastecimento e
                  operações. Trabalhei na implantação de sistemas de gestão e
                  painéis de indicadores. Hoje uso inteligência artificial para
                  analisar consumo e compras.
                </p>
              </>
            ) : (
              <>
                <blockquote>
                  “Já fui o profissional responsável por atualizar uma planilha
                  e o gestor que precisava tomar uma decisão com base nela.”
                </blockquote>
                <p>
                  Em mais de 20 anos na indústria de Manaus, passei pela
                  programação da produção, pela supervisão e pela coordenação de
                  logística até assumir a gestão de suprimentos e operações.
                </p>
                <p>
                  Liderei projetos para reduzir custos de transporte, participei
                  da implantação de sistemas de gestão e desenvolvi painéis de
                  indicadores. Hoje aplico inteligência artificial à análise de
                  consumo e compras.
                </p>
                <p>
                  Em Manaus, a vazante do rio pode mudar o prazo de uma
                  importação. É nessa hora que vale saber quanto tempo ainda
                  temos para agir.
                </p>
              </>
            )}
            <strong>João Paulo Costa</strong>
            <a className="linkAula" href={contato.linkedin}>
              Conheça minha trajetória no LinkedIn ↗
            </a>
          </div>
        </div>
        {!curso && (
          <dl className="marcos">
            {[
              ["20+ anos", "Na indústria de Manaus"],
              ["Gestão industrial", "Da programação à gerência"],
              ["Tecnologia", "Sistemas, dados e IA"],
              ["Amazônia", "Importações e transporte fluvial"],
            ].map(([a, b]) => (
              <div key={a}>
                <dt>{a}</dt>
                <dd>{b}</dd>
              </div>
            ))}
          </dl>
        )}
      </div>
    </section>
  );
}
