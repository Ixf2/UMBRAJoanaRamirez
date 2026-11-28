
import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router'
import Portrait from '../components/charactercard/Portrait.jsx'
import { obtenerPersonajePorId } from '../services/api.js'
import './CharacterDetail.css'

export default function PublicCharacterDetail() {
  const { id } = useParams()

  const [personaje, setPersonaje] = useState(null)
  const [cargando, setCargando] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    let activo = true

    setCargando(true)
    setError('')
    setPersonaje(null)

    obtenerPersonajePorId(id)
      .then(datos => {
        if (activo) setPersonaje(datos)
      })
      .catch(() => {
        if (activo) {
          setError('No se pudo cargar el personaje público.')
        }
      })
      .finally(() => {
        if (activo) setCargando(false)
      })

    return () => {
      activo = false
    }
  }, [id])

  const retrato = personaje
    ? {
        name: personaje.nombre,
        image: `/api/personajes/${encodeURIComponent(personaje.idPersonaje)}/imagen/miniatura`,
        portrait: personaje.retrato ?? 2
      }
    : null

  const atributos = personaje
    ? [
        { nombre: 'Fuerza', abreviatura: 'FUE', valor: personaje.fuerza },
        { nombre: 'Destreza', abreviatura: 'DES', valor: personaje.destreza },
        { nombre: 'Inteligencia', abreviatura: 'INT', valor: personaje.inteligencia },
        { nombre: 'Carisma', abreviatura: 'CAR', valor: personaje.carisma }
      ]
    : []

  return (
    <section className="public-detail-page">
      <Link to="/biblioteca" className="public-detail-back">
        <span aria-hidden="true">←</span>
        Volver a Biblioteca
      </Link>

      {cargando && (
        <p role="status">Cargando ficha...</p>
      )}

      {error && (
        <p role="alert" className="feedback error">
          {error}
        </p>
      )}

      {personaje && (
        <article className="public-character-sheet">
          <header className="public-sheet-heading">
            <span className="public-sheet-eyebrow">
              ✦ ARCHIVO DE PERSONAJES ✦
            </span>
            <span className="public-sheet-status">
              Personaje público
            </span>
          </header>

          <div className="public-sheet-hero">
            <div className="public-sheet-portrait">
              <Portrait character={retrato} />
            </div>

            <div className="public-sheet-identity">
              <p className="public-sheet-kicker">
                UMBRA · CRÓNICAS
              </p>

              <h2>{personaje.nombre}</h2>

              <div className="public-sheet-tags">
                {personaje.clase && (
                  <span>{personaje.clase}</span>
                )}

                {personaje.raza && (
                  <span>{personaje.raza}</span>
                )}

                <span className="public-sheet-level">
                  Nivel {personaje.nivel ?? 1}
                </span>
              </div>

              {personaje.origen && (
                <p className="public-sheet-origin">
                  ✧ {personaje.origen}
                </p>
              )}

              <div className="public-sheet-divider" />

              <p className="public-sheet-quote">
                Cada personaje guarda una historia.
                Cada historia deja una huella.
              </p>
            </div>
          </div>

          <div className="public-sheet-content">
            <section className="public-sheet-panel">
              <h3>
                <span aria-hidden="true">✦</span>
                Historia
              </h3>
              <p>
                {personaje.historia ||
                  'Esta historia aún está por escribir.'}
              </p>
            </section>

            <section className="public-sheet-panel">
              <h3>
                <span aria-hidden="true">✧</span>
                Personalidad
              </h3>
              <p>
                {personaje.personalidad ||
                  'Su personalidad sigue siendo un misterio.'}
              </p>
            </section>

            {personaje.rasgos?.length > 0 && (
              <section className="public-sheet-panel public-sheet-wide">
                <h3>
                  <span aria-hidden="true">✦</span>
                  Rasgos
                </h3>
                <ul className="public-sheet-traits">
                  {personaje.rasgos.map((rasgo, indice) => (
                    <li key={`${rasgo}-${indice}`}>
                      {rasgo}
                    </li>
                  ))}
                </ul>
              </section>
            )}
          </div>

          <section className="public-sheet-attributes">
            <div className="public-sheet-section-title">
              <span aria-hidden="true">✦</span>
              <h3>Atributos del personaje</h3>
              <span aria-hidden="true">✦</span>
            </div>

            <dl className="public-sheet-stats">
              {atributos.map(atributo => (
                <div
                  className="public-sheet-stat"
                  key={atributo.nombre}
                >
                  <dt>
                    <span className="public-stat-abbr">
                      {atributo.abreviatura}
                    </span>
                    <span>{atributo.nombre}</span>
                  </dt>
                  <dd>{atributo.valor ?? '—'}</dd>
                </div>
              ))}
            </dl>
          </section>

          <footer className="public-sheet-footer">
            <span>UMBRA · TUS HISTORIAS</span>
            <span aria-hidden="true">✧</span>
          </footer>
        </article>
      )}
    </section>
  )
}
