import { useEffect, useState } from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import PaginaAcasa from "./pages/PaginaAcasa";
import PaginaRetete from "./pages/PaginaRetete";
import PaginaPropune from "./pages/PaginaPropune";
import PaginaNuExista from "./pages/PaginaNuExista";

const CHEIE_FAVORITE = "retete_favorite_gusturi_de_acasa";

function App() {
  const [favorite, setFavorite] = useState(() => {
    try {
      const salvate = localStorage.getItem(CHEIE_FAVORITE);
      return salvate ? JSON.parse(salvate) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(CHEIE_FAVORITE, JSON.stringify(favorite));
    } catch {
      // Ignorăm erorile de stocare dacă apar
    }
  }, [favorite]);

  function peComutaFavorita(idReteta) {
    setFavorite((prev) =>
      prev.includes(idReteta)
        ? prev.filter((id) => id !== idReteta)
        : [...prev, idReteta]
    );
  }

  return (
    <BrowserRouter>
      <div className="app-layout">
        <Navbar />
        <Routes>
          <Route
            path="/"
            element={
              <PaginaAcasa
                favorite={favorite}
                peComutaFavorita={peComutaFavorita}
              />
            }
          />
          <Route
            path="/retete"
            element={
              <PaginaRetete
                favorite={favorite}
                peComutaFavorita={peComutaFavorita}
              />
            }
          />
          <Route path="/propune" element={<PaginaPropune />} />
          <Route path="*" element={<PaginaNuExista />} />
        </Routes>
        <Footer />
      </div>
    </BrowserRouter>
  );
}

export default App;