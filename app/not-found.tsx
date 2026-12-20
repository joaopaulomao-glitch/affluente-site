export const metadata = {
  title: "Página não encontrada | Affluente",
  description:
    "Volte ao início da Affluente ou consulte a próxima aula gratuita.",
  robots: { index: false, follow: false },
};
export default function NotFound() {
  return (
    <div className="wrap receipt">
      <h1>Não encontramos essa página.</h1>
      <p>
        Confira o endereço ou volte ao início para conhecer a Formação e o
        piloto da aplicação.
      </p>
      <a className="btn" href="/">
        Voltar ao início
      </a>
      <a href="/aula">Ver a próxima aula gratuita</a>
    </div>
  );
}
