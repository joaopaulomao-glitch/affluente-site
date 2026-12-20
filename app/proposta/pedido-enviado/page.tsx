import { meta } from "@/components/meta";
import { Recibo } from "@/components/recibo";
export const metadata = meta(
  "/proposta/pedido-enviado",
  "Pedido de proposta",
  "Confira o envio do pedido de proposta e o prazo de resposta da Affluente.",
  true,
);
export default function Page() {
  return (
    <div className="wrap receipt">
      <Recibo tipo="proposta" />
    </div>
  );
}
