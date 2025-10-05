import { Link } from "react-router-dom";
import { useEffect, useState } from "react";

export default function Navegacion() {
  const [navbarClass, setNavbarClass] = useState("navbar-dark bg-primary");

  useEffect(() => {
    const hora = new Date().getHours();

    if (hora >= 6 && hora < 12) {
      // Mañana
      setNavbarClass("navbar-light bg-warning");
    } else if (hora >= 12 && hora < 18) {
      // Tarde
      setNavbarClass("navbar-light bg-info");
    } else {
      // Noche
      setNavbarClass("navbar-dark bg-dark");
    }
  }, []);

  return (
    <nav className={`navbar navbar-expand-lg ${navbarClass}`}>
      <div className="container-fluid">
        <Link className="navbar-brand" to="/">
          Sistema de Recursos Humanos
        </Link>
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
          aria-controls="navbarNav"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav">
            <li className="nav-item">
              <Link className="nav-link active" aria-current="page" to="/">
                Inicio
              </Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/agregar">
                Agregar Empleado
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}
