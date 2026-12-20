import { meta } from "@/components/meta";
import { Recibo } from "@/components/recibo";
export const metadata = meta(
  "/aula/inscricao-feita",
  "Inscrição na aula",
  "Confira sua inscrição e adicione a aula gratuita ao calendário.",
  true,
);
export default function Page() {
  return (
    <div className="wrap receipt">
      <Recibo tipo="aula" />
    </div>
  );
}
