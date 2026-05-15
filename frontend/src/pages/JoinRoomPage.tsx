import { Link } from "react-router-dom";
import "../App.css";

export default function JoinRoomPage() {
  return (
    <main className="page-container">
      <section className="page-card small">
        <h1 className="page-title">Unirse a sala</h1>

        <p className="page-description">
          Ingresa el ID de una sala existente para participar en una sesión de
          estudio colaborativo.
        </p>

        <section className="form-section">
          <h2>ID de sala</h2>

          <form>
            <div className="form-group">
              <label htmlFor="roomId">ID de la sala</label>
              <input id="roomId" type="text" placeholder="Ejemplo: ABC123" />
            </div>

            <button className="primary-button" type="submit">
              Unirme a la sala
            </button>
          </form>
        </section>

        <p className="center-text">
          <Link className="text-link" to="/dashboard">
            Volver al dashboard
          </Link>
        </p>
      </section>
    </main>
  );
}