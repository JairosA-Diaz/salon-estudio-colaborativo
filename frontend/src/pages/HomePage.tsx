import { Link } from "react-router-dom";
import "../App.css";

export default function HomePage() {
  return (
    <main className="home-container">
      <section className="home-card">
        <span className="home-badge">Mini-proyecto 2</span>

        <h1 className="home-title">Salón de Estudio Colaborativo</h1>

        <p className="home-description">
          Plataforma web para crear salas de estudio en tiempo real, donde los
          estudiantes podrán comunicarse mediante chat, audio, video y
          compartición de pantalla.
        </p>

        <h2 className="home-section-title">Opciones principales</h2>

        <nav className="home-actions" aria-label="Navegación principal">
          <Link className="home-button primary" to="/login">
            Iniciar sesión
          </Link>

          <Link className="home-button secondary" to="/register">
            Registrarse
          </Link>

          <Link className="home-button outline" to="/dashboard">
            Ir al dashboard
          </Link>
        </nav>

        <section className="home-features" aria-label="Funciones principales">
          <article className="feature-card">
            <h3>Autenticación</h3>
            <p>Registro, inicio de sesión y gestión del perfil de usuario.</p>
          </article>

          <article className="feature-card">
            <h3>Salas privadas</h3>
            <p>Creación y acceso a salas de estudio mediante un ID único.</p>
          </article>

          <article className="feature-card">
            <h3>Chat en tiempo real</h3>
            <p>Mensajería síncrona con historial persistente de la sala.</p>
          </article>

          <article className="feature-card">
            <h3>Audio y video</h3>
            <p>Interacción colaborativa mediante WebRTC y compartir pantalla.</p>
          </article>
        </section>
      </section>
    </main>
  );
}