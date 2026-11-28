
import { useState } from 'react'
import { Link } from 'react-router'
import Icon from '../components/icon/Icon.jsx'
import Modal from '../components/modal/Modal.jsx'
import {
  downloadCharacters,
  importCharacters
} from '../utils/characterStore.js'
import './Profile.css'

export default function Profile({
  user,
  characters,
  onLogout,
  onImport
}) {
  const [backup, setBackup] = useState(null)
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')
  const [details, setDetails] = useState([])
  const [importing, setImporting] = useState(false)

  const totalPersonajes = characters.length

  const totalFavoritos = characters.filter(
    item => item.favorite
  ).length

  const totalPrivados = characters.filter(
    item => item.visibility === 'privado'
  ).length

  const totalPublicos = characters.filter(
    item => item.visibility === 'publico'
  ).length

  async function readBackup(event) {
    const file = event.target.files?.[0]
    event.target.value = ''

    if (!file) return

    setError('')
    setMessage('')
    setDetails([])

    try {
      if (file.size > 10 * 1024 * 1024) {
        throw new Error('El archivo no puede superar los 10 MB.')
      }

      const contenido = await file.text()
      const personajes = importCharacters(contenido)

      setBackup(personajes)
    } catch (failure) {
      setError(failure.message)
    }
  }

  async function restore() {
    if (!backup || importing) return

    setImporting(true)
    setError('')
    setMessage('')
    setDetails([])

    try {
      const resultado = await onImport(backup)

      setMessage(
        `Importación finalizada: ${resultado.importados} personajes ` +
        `importados, ${resultado.omitidos} omitidos y ` +
        `${resultado.imagenes} imágenes subidas.`
      )

      setDetails(resultado.errores)
      setBackup(null)
    } catch (failure) {
      setError(
        failure.message || 'No se pudo importar la biblioteca.'
      )
    } finally {
      setImporting(false)
    }
  }

  function exportBackup() {
    try {
      downloadCharacters(characters)
      setMessage('Copia JSON preparada.')
      setError('')
    } catch {
      setError('No se pudo exportar la biblioteca.')
    }
  }

  async function logout() {
    try {
      await onLogout()
    } catch {
      setError('No se pudo cerrar la sesión.')
    }
  }

  return (
    <section
      className="profile-panel umbra-profile"
      aria-labelledby="umbra-profile-title"
    >
      <header className="profile-hero">
        <div className="profile-hero-icon" aria-hidden="true">
          <Icon name="user" size={40} />
        </div>

        <div className="profile-hero-copy">
          <p className="profile-eyebrow">
            ✦ UMBRA · ARCHIVO DEL AVENTURERO
          </p>

          <h2 id="umbra-profile-title">
            Mi perfil
          </h2>

          <p>
            Tu identidad, tus historias y las crónicas
            que has creado.
          </p>
        </div>
      </header>

      <section
        className="profile-identity"
        aria-labelledby="profile-identity-title"
      >
        <p className="profile-section-eyebrow">
          IDENTIDAD DEL USUARIO
        </p>

        <h3 id="profile-identity-title">
          {user ? user.name : 'Invitado'}
        </h3>

        <p>
          {user
            ? user.email
            : 'Inicia sesión para gestionar tus personajes.'}
        </p>

        <div className="profile-account-status">
          <span aria-hidden="true">✦</span>

          {user
            ? 'Cuenta conectada a UMBRA'
            : 'Sesión de invitado'}
        </div>
      </section>

      <section
        className="profile-overview"
        aria-labelledby="profile-overview-title"
      >
        <h3 id="profile-overview-title">
          ✧ Tus crónicas en números
        </h3>

        <div className="profile-stat-grid">
          <div className="profile-stat-card">
            <strong>{totalPersonajes}</strong>
            <span>Personajes</span>
          </div>

          <div className="profile-stat-card">
            <strong>{totalFavoritos}</strong>
            <span>Favoritos</span>
          </div>

          <div className="profile-stat-card">
            <strong>{totalPrivados}</strong>
            <span>Privados</span>
          </div>

          <div className="profile-stat-card">
            <strong>{totalPublicos}</strong>
            <span>Públicos propios</span>
          </div>
        </div>
      </section>

      <div className="profile-main-action">
        <Link
          className="primary-button"
          to="/biblioteca"
        >
          Abrir mi biblioteca
        </Link>
      </div>

      <section
        className="profile-backup"
        aria-labelledby="profile-backup-title"
      >
        <div className="profile-section-heading">
          <p className="profile-section-eyebrow">
            ✦ CONSERVA TUS HISTORIAS
          </p>

          <h3 id="profile-backup-title">
            Copias de seguridad
          </h3>

          <p>
            Exporta tus fichas o recupera personajes
            antiguos desde un archivo JSON de UMBRA.
          </p>
        </div>

        <div className="profile-backup-grid">
          <div className="profile-backup-card">
            <h4>Exportar biblioteca</h4>

            <p>
              Descarga una copia JSON de los datos
              de tus personajes y sus favoritos.
            </p>

            <button
              type="button"
              className="secondary-button"
              onClick={exportBackup}
              disabled={importing}
            >
              Exportar biblioteca (JSON)
            </button>

            <p className="form-hint">
              La exportación no incluye automáticamente
              las imágenes almacenadas en MariaDB.
            </p>
          </div>

          <div className="profile-backup-card">
            <h4>Importar personajes</h4>

            <p>
              Recupera fichas desde una copia JSON.
              Se añadirán a MariaDB sin eliminar
              tus personajes actuales.
            </p>

            <label className="profile-import-label">
              Seleccionar copia de seguridad

              <input
                type="file"
                accept=".json,application/json"
                onChange={readBackup}
                disabled={importing || !user}
              />
            </label>

            <p className="form-hint">
              Archivo JSON de UMBRA.
              Tamaño máximo: 10 MB.
            </p>
          </div>
        </div>

        {importing && (
          <p role="status" className="profile-import-status">
            Importando personajes a MariaDB...
          </p>
        )}

        {message && (
          <p className="feedback success" role="status">
            {message}
          </p>
        )}

        {error && (
          <p className="feedback error" role="alert">
            {error}
          </p>
        )}

        {details.length > 0 && (
          <div className="feedback error" role="alert">
            <p>Hay elementos que necesitan revisión:</p>

            <ul>
              {details.map((item, index) => (
                <li key={index}>{item}</li>
              ))}
            </ul>
          </div>
        )}
      </section>

      <section
        className="profile-settings"
        aria-labelledby="profile-settings-title"
      >
        <div className="profile-section-heading">
          <p className="profile-section-eyebrow">
            ✧ PERSONALIZA TU EXPERIENCIA
          </p>

          <h3 id="profile-settings-title">
            Ajustes y preferencias
          </h3>
        </div>

        <div className="profile-links">
          <Link
            className="profile-setting-link"
            to="/accesibilidad"
          >
            <span>Preferencias de accesibilidad</span>
            <span aria-hidden="true">→</span>
          </Link>

          <Link
            className="profile-setting-link"
            to="/privacidad"
          >
            <span>Privacidad y uso</span>
            <span aria-hidden="true">→</span>
          </Link>
        </div>
      </section>

      {user && (
        <footer className="profile-session">
          <p>
            ¿Quieres abandonar el archivo por ahora?
          </p>

          <button
            type="button"
            className="secondary-button profile-logout"
            onClick={logout}
            disabled={importing}
          >
            Cerrar sesión
          </button>
        </footer>
      )}

      {backup && (
        <Modal
          title="Importar personajes a MariaDB"
          onClose={() => {
            if (!importing) setBackup(null)
          }}
        >
          <div className="action-stack">
            <p className="page-description">
              Se han encontrado {backup.length} personajes.
              Se añadirán a MariaDB sin eliminar tus fichas
              actuales.
            </p>

            <button
              type="button"
              className="primary-button"
              disabled={importing}
              onClick={restore}
            >
              {importing
                ? 'Importando...'
                : 'Confirmar importación'}
            </button>

            <button
              type="button"
              className="secondary-button"
              disabled={importing}
              onClick={() => setBackup(null)}
            >
              Cancelar
            </button>
          </div>
        </Modal>
      )}
    </section>
  )
}
