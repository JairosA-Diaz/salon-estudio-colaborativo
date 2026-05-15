import { Link } from "react-router-dom";
import "../App.css";

export default function DashboardPage() {
  return (
    <main className="page-container">
      <section className="page-card">
        <h1 className="page-title">Dashboard</h1>

        <p className="page-description">
          Desde aquí podrás crear salas, unirte a sesiones existentes y consultar
          tu perfil de usuario.
        </p>

        <section className="actions-grid">
          <Link className="action-card" to="/rooms/new">
            <h2>Crear sala</h2>
            <p>Organiza un nuevo espacio de estudio colaborativo.</p>
          </Link>

          <Link className="action-card" to="/rooms/join">
            <h2>Unirse a sala</h2>
            <p>Ingresa mediante el ID compartido por otro estudiante.</p>
          </Link>

          <Link className="action-card" to="/profile">
            <h2>Mi perfil</h2>
            <p>Consulta o actualiza tus datos personales.</p>
          </Link>
        </section>

        <section className="info-box">
          <h2>Mis salas</h2>
          <p>
            Por ahora no hay salas creadas. En los siguientes sprints aquí se
            listarán las salas asociadas al usuario autenticado.
          </p>
        </section>

        <p className="center-text">
          <Link className="text-link" to="/">
            Volver al inicio
          </Link>
        </p>
      </section>
    </main>
  );
}