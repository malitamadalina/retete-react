import { useState } from "react";

function FormularReteta() {
  const [titlu, setTitlu] = useState("");
  const [email, setEmail] = useState("");
  const [timpPreparare, setTimpPreparare] = useState("");
  const [erori, setErori] = useState({});
  const [trimisCuSucces, setTrimisCuSucces] = useState(false);

  function valideazaFormular() {
    const eroriNoi = {};

    if (titlu.trim().length < 3) {
      eroriNoi.titlu = "Numele rețetei trebuie să aibă cel puțin 3 caractere.";
    }

    if (!email.trim() || !email.includes("@")) {
      eroriNoi.email = "Introdu o adresă de email validă (trebuie să conțină @).";
    }

    const numarMinute = Number(timpPreparare);
    if (!timpPreparare.trim() || Number.isNaN(numarMinute) || numarMinute <= 0) {
      eroriNoi.timpPreparare = "Timpul de preparare trebuie să fie un număr mai mare ca 0.";
    }

    return eroriNoi;
  }

  function gestioneazaTrimitere(e) {
    e.preventDefault();
    const eroriGasite = valideazaFormular();
    setErori(eroriGasite);

    if (Object.keys(eroriGasite).length === 0) {
      setTrimisCuSucces(true);
      setTitlu("");
      setEmail("");
      setTimpPreparare("");
    } else {
      setTrimisCuSucces(false);
    }
  }

  return (
    <form className="formular-reteta" onSubmit={gestioneazaTrimitere} noValidate>
      <div className="camp-formular">
        <label htmlFor="titlu-reteta">Numele rețetei</label>
        <input
          id="titlu-reteta"
          type="text"
          value={titlu}
          onChange={(e) => setTitlu(e.target.value)}
          placeholder="Ex: Supă de pui cu tăiței"
        />
        {erori.titlu && <p className="mesaj-eroare">{erori.titlu}</p>}
      </div>

      <div className="camp-formular">
        <label htmlFor="email-autor">Emailul tău</label>
        <input
          id="email-autor"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="nume@exemplu.ro"
        />
        {erori.email && <p className="mesaj-eroare">{erori.email}</p>}
      </div>

      <div className="camp-formular">
        <label htmlFor="timp-preparare">Timp de preparare (minute)</label>
        <input
          id="timp-preparare"
          type="number"
          value={timpPreparare}
          onChange={(e) => setTimpPreparare(e.target.value)}
          placeholder="Ex: 30"
        />
        {erori.timpPreparare && <p className="mesaj-eroare">{erori.timpPreparare}</p>}
      </div>

      <button type="submit" className="btn-principal">Trimite propunerea</button>

      {trimisCuSucces && (
        <p className="mesaj-succes">Mulțumim! Propunerea ta de rețetă a fost înregistrată.</p>
      )}
    </form>
  );
}

export default FormularReteta;