import "../App.css";

export default function CompleteProfilePage() {
  return (
    <main className="page-container">
      <section className="page-card small">
        <h1 className="page-title">Completar perfil</h1>

        <p className="page-description">
          Elige un nombre de usuario único para finalizar tu registro con Google.
        </p>

        <section className="form-section">
          <h2>Username requerido</h2>

          <form>
            <div className="form-group">
              <label htmlFor="username">Nombre de usuario</label>
              <input id="username" type="text" placeholder="Elige un username" />
            </div>

            <button className="primary-button" type="submit">
              Guardar perfil
            </button>
          </form>
        </section>
      </section>
    </main>
  );
}