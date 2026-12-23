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
                A conta é simples e usa os números da sua equipe.
              </p>
              <p>
                Seu custo <span>por ano</span>
              </p>
              <p>
                Horas por mês na tarefa × custo médio da hora × 12 meses.
                Depois do pedido, você pode informar os seus números para
                receber a estimativa junto com a proposta. O tempo que a equipe
                liberar é medido no dia 30.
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
