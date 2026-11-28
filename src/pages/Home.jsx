
import { Link } from 'react-router'
import Hero from '../components/hero/Hero.jsx'
import CharacterCard from '../components/charactercard/CharacterCard.jsx'
import './Home.css'

export default function Home({ characters = [], user }) {
  const recent = [...characters]
    .sort((a, b) => Number(b.updatedAt || 0) - Number(a.updatedAt || 0))
    .slice(0, 3)

  return (
    <div className="umbra-home">
      <Hero user={user} />

      <section className="umbra-home-introduction">
        <p className="umbra-home-eyebrow">
          ✧ UN MUNDO DE HISTORIAS
        </p>

        <h2>Forja tu propia leyenda</h2>

        <p>
          En UMBRA, cada personaje tiene un origen,
          una personalidad y una historia que merece
          ser contada.
        </p>

        <div className="umbra-home-features">
          <article>
            <span aria-hidden="true">✦</span>
            <h3>Crea</h3>
            <p>
              Da vida a personajes únicos con sus propios
              atributos, retratos e historias.
            </p>
          </article>

          <article>
            <span aria-hidden="true">✧</span>
            <h3>Conserva</h3>
            <p>
              Organiza tus creaciones y guarda tus
              aventuras en una biblioteca personal.
            </p>
          </article>

          <article>
            <span aria-hidden="true">✦</span>
            <h3>Descubre</h3>
            <p>
              Explora personajes públicos y encuentra
              inspiración para nuevas leyendas.
            </p>
          </article>
        </div>
      </section>

      {user ? (
        <section
          className="umbra-home-recent"
          aria-labelledby="home-recent-title"
        >
          <div className="umbra-home-section-heading">
            <div>
              <p className="umbra-home-eyebrow">
                ✦ TUS ÚLTIMAS CRÓNICAS
              </p>

              <h2 id="home-recent-title">
                Personajes recientes
              </h2>
            </div>

            <Link to="/biblioteca" className="umbra-home-more">
              Ver biblioteca →
            </Link>
          </div>

          {recent.length > 0 ? (
            <div className="character-grid">
              {recent.map(character => (
                <CharacterCard
                  key={character.id}
                  character={character}
                />
              ))}
            </div>
          ) : (
            <div className="umbra-home-empty">
              <p>
                Tu biblioteca espera su primera historia.
              </p>

              <Link
                className="secondary-button"
                to="/crear-personaje"
              >
                Crear mi primer personaje
              </Link>
            </div>
          )}
        </section>
      ) : (
        <section className="umbra-home-invitation">
          <p className="umbra-home-eyebrow">
            ✦ TU AVENTURA COMIENZA AQUÍ
          </p>

          <h2>¿Preparado para escribir tu historia?</h2>

          <p>
            Regístrate para empezar a crear y guardar
            tus propios personajes.
          </p>

          <div className="umbra-home-invitation-actions">
            <Link className="primary-button" to="/registro">
              Crear mi cuenta
            </Link>

            <Link className="secondary-button" to="/login">
              Ya tengo cuenta
            </Link>
          </div>
        </section>
      )}

      <p className="umbra-home-closing">
        «Incluso en la oscuridad, una historia perdura.»
      </p>
    </div>
  )
}
