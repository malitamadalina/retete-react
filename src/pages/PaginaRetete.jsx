import ListaRetete from "../components/ListaRetete";

function PaginaRetete({ favorite, peComutaFavorita }) {
  return (
    <main className="container pagina">
      <h1>Toate rețetele</h1>
      <p className="subtitlu-pagina">
        Caută după nume, filtrează pe categorie și salvează-ți preparatele preferate.
      </p>
      <ListaRetete favorite={favorite} peComutaFavorita={peComutaFavorita} />
    </main>
  );
}

export default PaginaRetete;