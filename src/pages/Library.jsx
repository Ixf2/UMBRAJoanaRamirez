
import { Link, useLocation, useSearchParams } from 'react-router'
import CharacterCard from '../components/charactercard/CharacterCard.jsx'
import Icon from '../components/icon/Icon.jsx'
import { characterTypes } from '../data/characterOptions.js'
import PublicCharacters from '../components/publiccharacters/PublicCharacters.jsx'

const simplify = value =>
  String(value ?? '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLocaleLowerCase('es')

export default function Library({ characters = [] }) {
  const [params, setParams] = useSearchParams()
  const { state } = useLocation()

  const search = params.get('q') || ''
  const type = characterTypes.includes(params.get('class'))
    ? params.get('class')
    : ''
  const favorites = params.get('favorites') === '1'
  const sort = ['recent', 'name', 'level'].includes(params.get('sort'))
    ? params.get('sort')
    : 'recent'

  function updateFilter(key, value) {
    setParams(previous => {
      const next = new URLSearchParams(previous)

      if (value) {
        next.set(key, value)
      } else {
        next.delete(key)
      }

      return next
    }, { replace: true })
  }

  function clearFilters() {
    setParams({}, { replace: true })
  }

  const activeFilters = [
    ...(search.trim()
      ? [{ key: 'q', label: `Búsqueda: ${search.trim()}` }]
      : []),
    ...(type
      ? [{ key: 'class', label: `Clase: ${type}` }]
      : []),
    ...(favorites
      ? [{ key: 'favorites', label: 'Solo favoritos' }]
      : []),
    ...(sort !== 'recent'
      ? [{
          key: 'sort',
          label: sort === 'name'
            ? 'Orden: nombre'
            : 'Orden: mayor nivel'
        }]
      : [])
  ]

  const privateCharacters = characters.filter(
    character => character.visibility === 'privado'
  )

  const results = privateCharacters
    .filter(character => {
      const searchableText = [
        character.name,
        character.type,
        character.race,
        character.realm
      ].join(' ')

      return (
        simplify(searchableText).includes(simplify(search.trim())) &&
        (!type || character.type === type) &&
        (!favorites || character.favorite)
      )
    })
    .sort((a, b) => {
      if (sort === 'name') {
        return a.name.localeCompare(b.name, 'es')
      }

      if (sort === 'level') {
        return Number(b.level || 0) - Number(a.level || 0)
      }

      return Number(b.updatedAt || 0) -
        Number(a.updatedAt || 0)
    })

  return (
    <section className="umbra-library" aria-labelledby="library-title">
      <header className="library-intro">
        <p className="library-eyebrow">
          ✦ UMBRA · ARCHIVO DE CRÓNICAS
        </p>

        <h2 id="library-title">
          Biblioteca de personajes
        </h2>

        <p className="library-description">
          Cada alma tiene una historia.
          Explora tus personajes, descubre nuevas crónicas
          y da vida a tus próximas aventuras.
        </p>

        <Link
          className="primary-button library-create"
          to="/crear-personaje"
        >
          ✦ Crear personaje
        </Link>
      </header>

      {state?.message && (
        <p className="feedback success" role="status">
          {state.message}
        </p>
      )}

      <div className="library-filter-panel">
        <h3 className="library-filter-title">
          Buscar en el archivo
        </h3>

        <label className="search-field">
          <Icon name="search" />

          <input
            aria-label="Buscar por nombre, clase, raza u origen"
            type="search"
            value={search}
            maxLength={100}
            onChange={event => updateFilter('q', event.target.value)}
            placeholder="Buscar personaje…"
          />
        </label>

        <div className="form-row library-filters">
          <label>
            Clase

            <select
              value={type}
              onChange={event =>
                updateFilter('class', event.target.value)
              }
            >
              <option value="">Todas las clases</option>

              {characterTypes.map(item => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </label>

          <label>
            Ordenar

            <select
              value={sort}
              onChange={event =>
                updateFilter('sort', event.target.value)
              }
            >
              <option value="recent">Más recientes</option>
              <option value="name">Nombre</option>
              <option value="level">Mayor nivel</option>
            </select>
          </label>
        </div>

        <label className="preference-option">
          <input
            type="checkbox"
            checked={favorites}
            onChange={event =>
              updateFilter(
                'favorites',
                event.target.checked ? '1' : ''
              )
            }
          />

          Solo favoritos
        </label>

        {activeFilters.length > 0 && (
          <div
            className="active-filters"
            aria-label="Filtros activos"
          >
            <p className="active-filters-title">
              Filtros activos
            </p>

            <div className="filter-chip-list">
              {activeFilters.map(filter => (
                <button
                  key={filter.key}
                  type="button"
                  className="filter-chip"
                  onClick={() =>
                    updateFilter(filter.key, '')
                  }
                  aria-label={`Quitar filtro ${filter.label}`}
                >
                  <span>{filter.label}</span>
                  <span aria-hidden="true">×</span>
                </button>
              ))}
            </div>

            <button
              type="button"
              className="clear-filters-button"
              onClick={clearFilters}
            >
              Limpiar todos los filtros
            </button>
          </div>
        )}
      </div>

      <section
        className="private-characters-section"
        aria-labelledby="private-characters-title"
      >
        <div className="section-heading">
          <h2 id="private-characters-title">
            ✦ Mis personajes privados
          </h2>
        </div>

        <p
          className="search-results"
          role="status"
          aria-live="polite"
        >
          {results.length === 1
            ? '1 personaje privado encontrado.'
            : `${results.length} personajes privados encontrados.`}
        </p>

        {results.length > 0 && (
          <div className="character-grid">
            {results.map(character => (
              <CharacterCard
                key={character.id}
                character={character}
              />
            ))}
          </div>
        )}

        {results.length === 0 && (
          <div className="empty-state">
            <p>
              {privateCharacters.length > 0
                ? 'No hay personajes privados que coincidan con los filtros.'
                : 'Todavía no tienes personajes privados.'}
            </p>

            {characters.length === 0 && (
              <Link
                className="primary-button"
                to="/crear-personaje"
              >
                Crear mi primer personaje
              </Link>
            )}
          </div>
        )}
      </section>

      <PublicCharacters
        search={search}
        type={type}
        sort={sort}
        ownCharacters={characters}
      />
    </section>
  )
}
