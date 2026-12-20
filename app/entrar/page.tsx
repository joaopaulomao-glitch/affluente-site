import { meta } from "@/components/meta";
import { Sala } from "./sala";

export const dynamic = "force-dynamic";
export const metadata = meta(
  "/entrar", "Sala da aula gratuita", "Consulte o horário de abertura da sala.", true,
);

export default function Page() {
  return (
    <section className="dark entrada">
      <div className="wrap">
        <span className="local">Aula gratuita ao vivo</span>
        <Sala />
      </div>
    </section>
  );
}
