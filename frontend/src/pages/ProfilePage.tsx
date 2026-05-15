import { Link } from "react-router-dom";
import "../App.css";

export default function ProfilePage() {
  return (
    <main className="page-container">
      <section className="page-card">
        <h1 className="page-title">Mi perfil</h1>

        <p className="page-description">
          Consulta y administra la información de tu cuenta dentro de la
          plataforma.
        </p>

        <section className="info-box">
          <h2>Información del usuario</h2>
          <p>
            Aquí se mostrará el nombre, apellido, avatar, correo y username una
            vez se conecte Firebase Authentication y Firestore.
          </p>
        </section>

        <section className="info-box">
          <h2>Opciones de cuenta</h2>

          <button className="secondary-button">Editar perfil</button>
          <br />
          <br />
          <button className="danger-button">Eliminar cuenta</button>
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