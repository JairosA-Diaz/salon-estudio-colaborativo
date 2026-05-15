import { Link } from "react-router-dom";
import "../App.css";

export default function RoomPage() {
  return (
    <main className="page-container">
      <section className="page-card">
        <h1 className="page-title">Sala de estudio colaborativo</h1>

        <p className="page-description">
          Espacio principal para interactuar en tiempo real mediante video,
          audio, chat y compartición de pantalla.
        </p>

        <section className="room-layout">
          <div>
            <h2>Participantes conectados</h2>

            <div className="video-grid">
              <div className="video-placeholder">Usuario 1</div>
              <div className="video-placeholder">Usuario 2</div>
              <div className="video-placeholder">Usuario 3</div>
              <div className="video-placeholder">Usuario 4</div>
            </div>
          </div>

          <aside className="chat-box">
            <h2>Chat</h2>

            <div className="chat-message">
              <strong>Ana:</strong> Hola, ¿empezamos con el tema?
            </div>

            <div className="chat-message">
              <strong>Carlos:</strong> Sí, comparto pantalla en un momento.
            </div>

            <div className="form-group">
              <label htmlFor="message">Mensaje</label>
              <input id="message" type="text" placeholder="Escribe un mensaje" />
            </div>

            <button className="primary-button" type="button">
              Enviar
            </button>
          </aside>
        </section>

        <section className="room-controls" aria-label="Controles de la sala">
          <button type="button">Micrófono</button>
          <button type="button">Cámara</button>
          <button type="button">Compartir pantalla</button>
        </section>

        <p className="center-text">
          <Link className="text-link" to="/dashboard">
            Salir de la sala
          </Link>
        </p>
      </section>
    </main>
  );
}