import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, useNavigate } from 'react-router'
import Icon from '../icon/Icon.jsx'
import { menuItems } from '../../data/navigation.js'
import "./Header.css"

export default function Header({
  onNotify,
  onLogout,
  login = false,
  user
}) {
  const [menuOpen, setMenuOpen] = useState(false)
  const [loggingOut, setLoggingOut] = useState(false)
  const [logoutError, setLogoutError] = useState('')
  const header = useRef(null)
  const menuButton = useRef(null)
  const navigate = useNavigate()

  useEffect(() => {
    if (!menuOpen) return

    function closeOutside(event) {
      if (header.current && !header.current.contains(event.target)) {
        setMenuOpen(false)
      }
    }

    document.addEventListener('pointerdown', closeOutside)

    return () => {
      document.removeEventListener('pointerdown', closeOutside)
    }
  }, [menuOpen])

  function closeMenu() {
    setMenuOpen(false)
    menuButton.current?.focus()
  }

  async function handleLogout() {
    if (loggingOut) return

    setLoggingOut(true)
    setLogoutError('')
    setMenuOpen(false)

    try {
      await onLogout()
      navigate('/inicio', { replace: true })
    } catch {
      setLogoutError('No se pudo cerrar la sesión. Inténtalo de nuevo.')
    } finally {
      setLoggingOut(false)
    }
  }

  return (
    <header
      ref={header}
      className="header"
      onKeyDown={event => {
        if (event.key === 'Escape' && menuOpen) {
          closeMenu()
        }
      }}
    >
      {login ? (
        <Link
          className="icon-button"
          to="/inicio"
          aria-label="Volver al inicio"
        >
          <Icon name="back" />
        </Link>
      ) : (
        <button
          ref={menuButton}
          className="icon-button"
          type="button"
          aria-label={menuOpen ? 'Cerrar menú' : 'Abrir menú'}
          aria-expanded={menuOpen}
          aria-controls="header-menu"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <Icon name="menu" />
        </button>
      )}

      <Link
        className="brand"
        to="/inicio"
        aria-label="Umbra, inicio"
        onClick={() => setMenuOpen(false)}
      >
        <Icon name="crest" size={27} />
        <span>UMBRA</span>
      </Link>

      <div className="header-actions">
        {login ? (
          <Link
            className="icon-button"
            to="/ayuda"
            aria-label="Ayuda y soporte"
          >
            <Icon name="help" />
          </Link>
        ) : (
          <>
            <button
              className="icon-button notification-trigger"
              type="button"
              aria-label="Notificaciones"
              onClick={onNotify}
            >
              <Icon name="bell" />
            </button>

            {user && (
              <button
                className="header-logout"
                type="button"
                onClick={handleLogout}
                disabled={loggingOut}
                aria-label="Cerrar sesión"
                title="Cerrar sesión"
              >
                <Icon name="logout" size={19} />
                <span>
                  {loggingOut ? 'Cerrando...' : 'Cerrar sesión'}
                </span>
              </button>
            )}
          </>
        )}
      </div>

      {!login && menuOpen && (
        <nav
          id="header-menu"
          className="header-popover"
          aria-label="Menú de secciones"
        >

          <div className="header-menu-heading">
            <Icon name="crest" size={24} />

            <div>
              <strong>UMBRA</strong>
              <span>✦ EXPLORA TU UNIVERSO</span>
            </div>
          </div>


          <div className="header-menu-links">
            {menuItems
              .filter(item => !user || item.path !== '/login')
              .map(item =>
                item.path === '/ayuda.html' ? (
                  <a
                    key={item.path}
                    href="/ayuda_manual/index.html"
                    className="header-menu-link"
                    onClick={() => setMenuOpen(false)}
                  >
                    <Icon name="book" size={19} />
                    <span>{item.label}</span>
                    <Icon name="chevron" size={16} />
                  </a>
                ) : (
                  <NavLink
                    key={item.path}
                    to={item.path}
                    className={({ isActive }) =>
                      `header-menu-link${isActive ? ' active' : ''}`
                    }
                    onClick={() => setMenuOpen(false)}
                  >
                    {item.icon ? (
                      <Icon name={item.icon} size={19} />
                    ) : (
                      <Icon name="sparkle" size={19} />
                    )}
                    <span>{item.label}</span>
                    <Icon name="chevron" size={16} />
                  </NavLink>
                )
              )}
          </div>


          <p className="header-menu-footer">
            ✧ Cada alma tiene una historia ✧
          </p>

        </nav>
      )}

      {logoutError && (
        <p className="header-logout-error" role="alert">
          {logoutError}
        </p>
      )}
    </header>
  )
}
