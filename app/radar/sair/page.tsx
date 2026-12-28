import { meta } from "@/components/meta";
import { Saida } from "./saida";

export const dynamic = "force-dynamic";
export const metadata = meta(
  "/radar/sair",
  "Sair da lista do Radar",
  "Confirme se deseja deixar de receber o boletim mensal.",
  true,
);

export default function Page() {
  return (
    <section className="dark entrada">
      <div className="wrap">
        <span className="local">Radar Affluente</span>
        <Saida />
      </div>
    </section>
  );
}
