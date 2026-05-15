import { Link } from "react-router-dom";
import "../App.css";

export default function NotFoundPage() {
  return (
    <main className="page-container">
      <section className="page-card small">
        <h1 className="page-title">Página no encontrada</h1>

        <p className="page-description">
          La ruta que intentas visitar no existe o todavía no ha sido configurada
          en la aplicación.
        </p>

        <p className="center-text">
          <Link className="text-link" to="/">
            Volver al inicio
          </Link>
        </p>
      </section>
    </main>
  );
}