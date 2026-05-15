import { Link } from "react-router-dom";
import "../App.css";

export default function RegisterPage() {
  return (
    <main className="page-container">
      <section className="page-card small">
        <h1 className="page-title">Registro de usuario</h1>

        <p className="page-description">
          Crea tu cuenta para participar en salas de estudio en tiempo real.
        </p>

        <section className="form-section">
          <h2>Datos personales</h2>

          <form>
            <div className="form-group">
              <label htmlFor="names">Nombres</label>
              <input id="names" type="text" placeholder="Ingresa tus nombres" />
            </div>

            <div className="form-group">
              <label htmlFor="lastNames">Apellidos</label>
              <input
                id="lastNames"
                type="text"
                placeholder="Ingresa tus apellidos"
              />
            </div>

            <div className="form-group">
              <label htmlFor="username">Nombre de usuario</label>
              <input
                id="username"
                type="text"
                placeholder="Ejemplo: aprendiz123"
              />
            </div>

            <div className="form-group">
              <label htmlFor="email">Correo electrónico</label>
              <input id="email" type="email" placeholder="correo@ejemplo.com" />
            </div>

            <div className="form-group">
              <label htmlFor="password">Contraseña</label>
              <input
                id="password"
                type="password"
                placeholder="Crea una contraseña segura"
              />
            </div>

            <button className="primary-button" type="submit">
              Crear cuenta
            </button>
          </form>
        </section>

        <p className="center-text">
          ¿Ya tienes cuenta?{" "}
          <Link className="text-link" to="/login">
            Inicia sesión
          </Link>
        </p>
      </section>
    </main>
  );
}