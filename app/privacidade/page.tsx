import { meta } from "@/components/meta";
import { contato } from "@/conteudo/contato";
export const metadata = meta(
  "/privacidade",
  "Privacidade e uso de dados",
  "Entenda quais dados a Affluente recebe nos formulários, para que os usa e como solicitar acesso, correção ou exclusão.",
);
export default function Page() {
  return (
    <>
      <section className="dark privacidade">
        <div className="wrap hero">
          <h1>Como cuidamos dos seus dados</h1>
          <p>
            Veja o que acontece com as informações que você envia ao se
            inscrever na aula, pedir uma proposta ou assinar o Radar.
          </p>
        </div>
      </section>
      <section className="privacy">
        <div className="wrap block">
          <div>
            <section>
              <h2>Quem é o responsável?</h2>
              <p>
                João Paulo Costa é o responsável pelo tratamento dos dados na
                Affluente, CNPJ {contato.cnpj}, em Manaus, AM.
              </p>
            </section>
            <section>
              <h2>O que coletamos e para quê?</h2>
              <p>
                <strong>Aula gratuita.</strong> Pedimos nome, e-mail, WhatsApp,
                empresa e cargo para enviar o acesso e falar sobre a aula e a
                Formação. Depois da inscrição, você pode informar o tamanho da
                equipe e as ferramentas de inteligência artificial permitidas.
              </p>
              <p>
                <strong>Proposta.</strong> Pedimos nome, cargo, empresa, e-mail,
                WhatsApp e tamanho da turma. Descrever a tarefa é opcional. Após
                o registro, você pode informar horas, custo, indicador,
                ferramentas, sistema de gestão e contatos profissionais
                autorizados do RH e do fornecedor do sistema. Usamos esses dados
                para preparar a proposta. Só estimamos o custo com horas e valor
                por hora.
              </p>
              <p>
                <strong>Radar.</strong> Usamos seu nome e e-mail para enviar o
                boletim mensal. Informar a empresa é opcional. Para cancelar,
                responda ao boletim ou escreva para {contato.email}.
              </p>
            </section>
            <section>
              <h2>Como registramos a origem de um pedido?</h2>
              <p>
                Ao enviar um formulário, registramos a página, a data, a hora e
                um código para evitar duplicidade. Se você chegou por um link de
                campanha, guardamos a origem da visita nessa aba do navegador
                durante a sessão e a incluímos no envio. A confirmação usa um
                código temporário nessa aba para associar respostas opcionais ao
                registro inicial. Podemos contar visitas, inícios de formulário,
                envios e cliques na agenda por página e dia. Esses totais não
                incluem respostas ou identificação do visitante.
              </p>
            </section>
            <section>
              <h2>Onde ficam os dados e por quanto tempo?</h2>
              <p>
                Usamos a Vercel para hospedar o site e os serviços do Google
                para registrar as respostas e enviar avisos. Não vendemos seus
                dados. Excluímos os registros depois de {contato.prazo} sem
                contato ou antes, se você solicitar.
              </p>
            </section>
            <section>
              <h2>Como consultar, corrigir ou excluir seus dados?</h2>
              <p>
                Escreva para {contato.email}. Você também pode pedir que a
                Affluente deixe de entrar em contato. Respondemos em até{" "}
                {contato.resposta}.
              </p>
            </section>
            <p>Última atualização em {contato.atualizada}.</p>
          </div>
        </div>
      </section>
    </>
  );
}
