import { Link } from "react-router-dom";
import "../App.css";

export default function CreateRoomPage() {
  return (
    <main className="page-container">
      <section className="page-card small">
        <h1 className="page-title">Crear sala</h1>

        <p className="page-description">
          Crea una sala privada de estudio y comparte su ID con otros
          participantes.
        </p>

        <section className="form-section">
          <h2>Datos de la sala</h2>

          <form>
            <div className="form-group">
              <label htmlFor="roomName">Nombre de la sala</label>
              <input
                id="roomName"
                type="text"
                placeholder="Ejemplo: Estudio de programación"
              />
            </div>

            <button className="primary-button" type="submit">
              Crear sala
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