import { meta } from "@/components/meta";
import { Formulario } from "@/components/formulario";

export const metadata = meta(
  "/proposta",
  "Solicitar proposta para uma turma",
  "Peça uma proposta da Formação Affluente: IA no Abastecimento com os dados da sua equipe. Você recebe a proposta por e-mail em até 48 horas.",
);
export default function Page() {
  return (
    <>
      <section className="dark proposta">
        <div className="wrap hero">
          <span className="local">Formação Affluente: IA no Abastecimento</span>
          <h1>Uma proposta para a sua equipe em até 48 horas</h1>
          <p>
            Informe seus dados e o tamanho da turma. João Paulo envia a proposta
            por e-mail, sem reunião obrigatória. Depois do pedido, você pode
            incluir as horas e o custo por hora para receber uma estimativa do
            custo atual da rotina.
          </p>
        </div>
      </section>
      <section className="quote pair">
        <div className="wrap block">
          <Formulario tipo="proposta" />
          <aside>
            <div>
              <h2>Quanto a rotina custa hoje?</h2>
              <p>
                Exemplo fictício. Uma equipe dedica 40 horas por mês à
                conferência de pedidos, a um custo médio de R$ 45 por hora.
              </p>
              <p>
                R$ 21.600 <span>por ano</span>
              </p>
              <p>
                São 40 horas × R$ 45 × 12 meses. Esse valor representa o custo
                atual da tarefa. O tempo que a equipe conseguir liberar será
                medido no dia 30.
              </p>
            </div>
            <div>
              <h2>Como a contratação funciona</h2>
              <ol>
                <li>
                  Você recebe a proposta em até 48 horas. A Formação custa R$
                  7.500 por turma de até 12 pessoas. Para grupos maiores,
                  organizamos mais de uma turma.
                </li>
                <li>
                  Se quiser, agendamos uma conversa sem custo com você e quem
                  decide a compra.
                </li>
                <li>
                  Antes de contratar, confira a liberação do Claude e uma
                  licença por participante. Com a aprovação, combinamos as datas
                  das quatro semanas.
                </li>
              </ol>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
