import { Link } from "react-router-dom";
import "../App.css";

export default function LoginPage() {
  return (
    <main className="page-container">
      <section className="page-card small">
        <h1 className="page-title">Iniciar sesión</h1>

        <p className="page-description">
          Ingresa a tu cuenta para acceder a tus salas de estudio colaborativo.
        </p>

        <section className="form-section">
          <h2>Datos de acceso</h2>

          <form>
            <div className="form-group">
              <label htmlFor="email">Correo electrónico</label>
              <input id="email" type="email" placeholder="correo@ejemplo.com" />
            </div>

            <div className="form-group">
              <label htmlFor="password">Contraseña</label>
              <input
                id="password"
                type="password"
                placeholder="Ingresa tu contraseña"
              />
            </div>

            <button className="primary-button" type="submit">
              Ingresar
            </button>
          </form>
        </section>

        <p className="center-text">
          ¿No tienes cuenta?{" "}
          <Link className="text-link" to="/register">
            Regístrate aquí
          </Link>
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