function CardReteta({ reteta, esteFavorita, peComutaFavorita }) {
  return (
    <article className="card-reteta">
      <img
        src={reteta.imagine}
        alt={reteta.titlu}
        className="card-imagine"
      />
      <div className="card-continut">
        <div className="card-meta">
          <span className="badge">{reteta.categorie}</span>
          <span className="timp">{reteta.timp} min</span>
        </div>
        <h3>{reteta.titlu}</h3>
        <p className="card-descriere">{reteta.descriere}</p>
        <button
          type="button"
          className={esteFavorita ? "btn-favorit activ" : "btn-favorit"}
          onClick={() => peComutaFavorita(reteta.id)}
        >
          {esteFavorita ? "★ La favorite" : "☆ Adaugă la favorite"}
        </button>
      </div>
    </article>
  );
}

export default CardReteta;