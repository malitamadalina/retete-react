import { Link } from "react-router-dom";

function Navbar() {
  return (
    <header className="site-header">
      <div className="container header-inner">
        <Link to="/" className="brand">Gusturi de Acasă</Link>
        <nav className="nav-menu">
          <Link to="/">Acasă</Link>
          <Link to="/retete">Rețete</Link>
          <Link to="/propune">Propune o rețetă</Link>
        </nav>
      </div>
    </header>
  );
}

export default Navbar;