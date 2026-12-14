import React from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import { useFavorites } from '../context/FavoritesContext.jsx'
import { CloseIcon, LeafIcon, MenuIcon, SearchIcon } from './Icons.jsx'

const navigation = [
  { label: 'Home', to: '/' },
  { label: 'Recipes', to: '/recipes' },
  { label: 'Favorites', to: '/favorites' },
  { label: 'About', to: '/about' },
]

export default function Header({ query, onQueryChange }) {
  const [menuOpen, setMenuOpen] = React.useState(false)
  const { favorites } = useFavorites()
  const navigate = useNavigate()

  React.useEffect(() => {
    if (!menuOpen) return undefined
    function handleKeyDown(event) {
      if (event.key === 'Escape') setMenuOpen(false)
    }
    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [menuOpen])

  function handleHeaderSearch(event) {
    event.preventDefault()
    setMenuOpen(false)
    navigate('/recipes')
  }

  return (
    <header className="site-header">
      <div className="header-inner">
        <Link className="brand" to="/" aria-label="TastyFood home" onClick={() => setMenuOpen(false)}>
          <span>TastyFood</span>
          <LeafIcon className="brand-leaf" />
        </Link>

        <nav
          className={`site-nav${menuOpen ? ' mobile-open' : ''}`}
          id="primary-navigation"
          aria-label="Main navigation"
        >
          {navigation.map(({ label, to }) => (
            <NavLink
              key={to}
              to={to}
              end={to === '/'}
              className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}
              onClick={() => setMenuOpen(false)}
            >
              <span>{label}</span>
              {to === '/favorites' && favorites.length > 0 && (
                <span className="nav-badge" aria-label={`${favorites.length} saved`}>
                  {favorites.length}
                </span>
              )}
            </NavLink>
          ))}
        </nav>

        <div className="header-actions">
          <form className="header-search" role="search" onSubmit={handleHeaderSearch}>
            <SearchIcon />
            <input
              type="search"
              placeholder="Search recipes..."
              aria-label="Search recipes"
              value={query}
              onChange={(event) => onQueryChange(event.target.value)}
            />
          </form>

          <button
            className="icon-button menu-button"
            type="button"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            aria-controls="primary-navigation"
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <CloseIcon /> : <MenuIcon />}
          </button>
        </div>
      </div>
    </header>
  )
}
