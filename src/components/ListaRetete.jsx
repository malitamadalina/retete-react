import { useEffect, useState } from "react";
import { retete } from "../data/retete";
import CardReteta from "./CardReteta";

function ListaRetete({ favorite, peComutaFavorita }) {
  const [listaRetete, setListaRetete] = useState([]);
  const [seIncarca, setSeIncarca] = useState(true);
  const [textCautare, setTextCautare] = useState("");
  const [categorieSelectata, setCategorieSelectata] = useState("Toate");

  useEffect(() => {
    const timer = setTimeout(() => {
      setListaRetete(retete);
      setSeIncarca(false);
    }, 400);

    return () => clearTimeout(timer);
  }, []);

  const categorii = ["Toate", "Mic dejun", "Fel principal", "Desert"];

  const reteteFiltrate = listaRetete.filter((item) => {
    const potrivesteCategorie =
      categorieSelectata === "Toate" || item.categorie === categorieSelectata;
    const potrivesteCautare = item.titlu
      .toLowerCase()
      .includes(textCautare.trim().toLowerCase());

    return potrivesteCategorie && potrivesteCautare;
  });

  if (seIncarca) {
    return <p className="mesaj-stare">Se încarcă rețetele...</p>;
  }

  return (
    <section>
      <div className="controale-filtrare">
        <input
          type="text"
          placeholder="Caută o rețetă după nume..."
          value={textCautare}
          onChange={(e) => setTextCautare(e.target.value)}
          className="input-cautare"
        />

        <div className="butoane-categorii">
          {categorii.map((cat) => (
            <button
              key={cat}
              type="button"
              className={categorieSelectata === cat ? "btn-filtru activ" : "btn-filtru"}
              onClick={() => setCategorieSelectata(cat)}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <p className="info-favorite">
        Rețete salvate la favorite (păstrate la reîncărcare): <strong>{favorite.length}</strong>
      </p>

      {reteteFiltrate.length === 0 ? (
        <p className="mesaj-stare">Nu s-au găsit rețete pentru căutarea sau filtrul ales.</p>
      ) : (
        <div className="grila-retete">
          {reteteFiltrate.map((reteta) => (
            <CardReteta
              key={reteta.id}
              reteta={reteta}
              esteFavorita={favorite.includes(reteta.id)}
              peComutaFavorita={peComutaFavorita}
            />
          ))}
        </div>
      )}
    </section>
  );
}

export default ListaRetete;