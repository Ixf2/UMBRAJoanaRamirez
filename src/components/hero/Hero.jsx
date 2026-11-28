
import { Link } from 'react-router'

export default function Hero({ user }) {
  return (
    <section className="hero umbra-home-hero" aria-labelledby="hero-title">
      <div
        className="hero-landscape"
        role="img"
        aria-label="Castillo de UMBRA entre montañas y niebla"
      />

      <div className="umbra-hero-overlay">
        <div className="hero-copy">
          <p className="umbra-hero-eyebrow">
            ✦ BIENVENIDO AL UNIVERSO DE UMBRA
          </p>

          <h1 id="hero-title">
            Que tus historias
            <br />
            nunca se apaguen.
          </h1>

          <p className="umbra-hero-description">
            Crea personajes, escribe sus leyendas y conserva
            cada aventura en tu propia biblioteca.
            Un universo de historias te espera.
          </p>

          <div className="umbra-hero-actions">
            {user ? (
              <>
                <Link
                  className="primary-button umbra-hero-primary"
                  to="/biblioteca"
                >
                  ✦ Explorar mi biblioteca
                </Link>

                <Link
                  className="secondary-button umbra-hero-secondary"
                  to="/crear-personaje"
                >
                  Crear personaje
                </Link>
              </>
            ) : (
              <>
                <Link
                  className="primary-button umbra-hero-primary"
                  to="/login"
                >
                  ✦ Iniciar sesión
                </Link>

                <Link
                  className="secondary-button umbra-hero-secondary"
                  to="/registro"
                >
                  Crear cuenta
                </Link>
              </>
            )}
          </div>

          <p className="umbra-hero-signature">
            ✧ Cada alma tiene una historia ✧
          </p>
        </div>
      </div>
    </section>
  )
}
