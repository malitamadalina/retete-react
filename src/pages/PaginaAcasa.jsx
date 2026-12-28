import { Link } from "react-router-dom";
import { retete } from "../data/retete";
import CardReteta from "../components/CardReteta";

function PaginaAcasa({ favorite, peComutaFavorita }) {
  const recomandate = retete.slice(0, 3);

  return (
    <main className="container pagina">
      <section className="hero">
        <h1>Rețete simple și gustoase, gătite acasă</h1>
        <p>
          Descoperă preparate rapide pentru micul dejun, mese principale și deserturi,
          cu imagini clare și timpi reali de preparare.
        </p>
        <Link to="/retete" className="btn-principal">Vezi toate rețetele</Link>
      </section>

      <section className="sectiune">
        <h2>Recomandările zilei</h2>
        <div className="grila-retete">
          {recomandate.map((reteta) => (
            <CardReteta
              key={reteta.id}
              reteta={reteta}
              esteFavorita={favorite.includes(reteta.id)}
              peComutaFavorita={peComutaFavorita}
            />
          ))}
        </div>
      </section>
    </main>
  );
}

export default PaginaAcasa;