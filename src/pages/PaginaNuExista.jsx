import { Link } from "react-router-dom";

function PaginaNuExista() {
  return (
    <main className="container pagina pagina-404">
      <h1>404 — Pagina nu există</h1>
      <p>Adresa pe care ai accesat-o nu există pe acest site.</p>
      <Link to="/" className="btn-principal">Înapoi la pagina principală</Link>
    </main>
  );
}

export default PaginaNuExista;