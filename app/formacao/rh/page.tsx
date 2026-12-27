import { meta } from "@/components/meta";
import { contato } from "@/conteudo/contato";
export const metadata = meta(
  "/formacao/rh",
  "Formação para empresas | Ficha para o RH",
  "Confira o programa, o investimento por turma, a avaliação, o certificado e os requisitos para contratar a Formação Affluente: IA no Abastecimento.",
);
export default function Page() {
  return (
    <>
      <section className="dark formacao-rh">
        <div className="wrap hero">
          <img
            className="paperLogo"
            src="/affluente-logo-claro.svg"
            alt="Affluente"
            width="134"
          />
          <p>Formação Affluente: IA no Abastecimento</p>
          <h1>Um projeto por participante. Medição no dia 30.</h1>
          <p>
            A equipe usa inteligência artificial (IA) para comparar cotações, acompanhar pedidos e cobrar fornecedores. A diretoria compara tempo e qualidade antes e depois da Formação.
          </p>
        </div>
      </section>
      <section className="sheet">
        <div className="wrap block">
          <h2>Ficha para Recursos Humanos</h2>
          <table className="ficha">
            <tbody>
              <tr>
                <th scope="row">Público</th>
                <td>
                  Analistas e assistentes de compras, planejamento e controle da
                  produção (PCP), estoque e importação que já usam Excel.
                </td>
              </tr>
              <tr>
                <th scope="row">Turma</th>
                <td>De 1 a 12 pessoas da mesma empresa.</td>
              </tr>
              <tr>
                <th scope="row">Instrutor</th>
                <td>
                  João Paulo Costa, gerente de operações com mais de 20 anos de
                  experiência industrial em Manaus.
                </td>
              </tr>
              <tr>
                <th scope="row">Carga horária</th>
                <td>
                  16 horas em 4 semanas. Dois encontros presenciais de 6 horas e
                  quatro aulas on-line de 1 hora, ao vivo.
                </td>
              </tr>
              <tr>
                <th scope="row">Avaliação</th>
                <td>
                  Dez questões práticas antes e depois da Formação e um projeto
                  final sobre uma tarefa da área.
                </td>
              </tr>
              <tr>
                <th scope="row">Certificado</th>
                <td>
                  Formação Affluente: IA no Abastecimento, 16 h. Exige ao menos
                  75% de presença e aprovação no projeto final. Quem não cumprir recebe uma declaração de participação com as horas cumpridas.
                </td>
              </tr>
              <tr>
                <th scope="row">Entregas</th>
                <td>
                  Um projeto por participante, regras de uso de IA da equipe e
                  relatório do gestor no dia 30.
                </td>
              </tr>
              <tr>
                <th scope="row">Dados</th>
                <td>
                  Os exercícios usam uma fábrica fictícia. Dados reais só no
                  projeto final, com autorização escrita e sem dados pessoais.
                </td>
              </tr>
              <tr>
                <th scope="row">Valor por turma</th>
                <td>
                  R$ 7.500 por turma. Metade na assinatura e metade na entrega
                  do relatório.
                </td>
              </tr>
              <tr>
                <th scope="row">A empresa fornece</th>
                <td>
                  Acesso ao Claude no navegador, uma licença por pessoa e sala
                  para os dois encontros. Se preferir outro local, a proposta
                  inclui a cotação.
                </td>
              </tr>
            </tbody>
          </table>
          <p>
            A Formação é independente e não é um treinamento oficial da
            Anthropic, criadora do Claude.
          </p>
          <p className="soImpressao">
            Peça a proposta em <strong>affluente.com.br/proposta</strong>. Você
            recebe a resposta por e-mail em até 48 horas.
          </p>
        </div>
      </section>
      <section className="request alt">
        <div className="wrap block">
          <div>
            <div>
              <h2>Receba a proposta em até 48 horas</h2>
              <p>
                Informe seus dados e o tamanho da turma. Se quiser, conte qual
                rotina a equipe deseja melhorar.
              </p>
              <p>
                O gestor quer ver um exemplo?{" "}
                <a href="/aula">Veja a aula gratuita de 30 minutos.</a>
              </p>
              <p>
                É de uma consultoria de RH ou de treinamento em Manaus? Fale
                com João Paulo pelo <a href={contato.whatsapp}>WhatsApp</a>.
              </p>
            </div>
            <a href="/proposta">Pedir proposta</a>
          </div>
        </div>
      </section>
    </>
  );
}
