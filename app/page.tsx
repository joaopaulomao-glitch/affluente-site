import estilo from "./provisoria.module.css";

const whatsapp =
  "https://wa.me/5592974008668?text=Ol%C3%A1%2C%20Jo%C3%A3o.%20Vi%20a%20p%C3%A1gina%20da%20Affluente%20e%20quero%20conversar.";

export default function Provisoria() {
  return (
    <div className={estilo.pagina}>
      <header className={estilo.topo}>
        <div className={estilo.caixa}>
          <img className={estilo.logo} src="/affluente-logo.svg" alt="Affluente" width={166} height={30} />
        </div>
      </header>
      <main className={estilo.centro}>
        <div className={`${estilo.caixa} ${estilo.texto}`}>
          <h1 className={estilo.titulo}>Abastecimento sem falta.</h1>
          <p className={estilo.apoio}>
            A Affluente ajuda a indústria de Manaus a não parar por falta de insumo. O site novo entra no ar em janeiro.
          </p>
          <p>
            A primeira aula grátis para gestores de supply, PCP e compras é na terça, 26/01/2027, às 18h, e depois se repete toda terça, no mesmo horário. As inscrições
            abrem em janeiro.
          </p>
          <a className={estilo.botao} href={whatsapp}>
            Falar com João Paulo Costa no WhatsApp
          </a>
        </div>
      </main>
      <footer className={estilo.rodape}>
        <div className={estilo.caixa}>Affluente, Manaus, AM</div>
      </footer>
    </div>
  );
}
