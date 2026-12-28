import FormularReteta from "../components/FormularReteta";

function PaginaPropune() {
  return (
    <main className="container pagina">
      <h1>Propune o rețetă</h1>
      <p className="subtitlu-pagina">
        Ai o rețetă preferată pe care vrei să o adăugăm? Completează câmpurile de mai jos.
      </p>
      <FormularReteta />
    </main>
  );
}

export default PaginaPropune;