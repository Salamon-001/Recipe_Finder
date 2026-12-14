import React from 'react'
import { Link, useLocation } from 'react-router-dom'
import { LeafIcon, MenuIcon, SearchIcon, UserIcon } from './Icons.jsx'

const navigation = [
  ['Home', '/'],
  ['Recipes', '/recipes'],
  ['Categories', '#categories'],
  ['Collections', '#collections'],
  ['Meal Plans', '#meal-plans'],
  ['About', '#about'],
]

export default function Header({ query, onQueryChange, onSearch }) {
  const { pathname, hash } = useLocation()
  const [menuOpen, setMenuOpen] = React.useState(false)

  function isActive(href) {
    if (href === '/') return pathname === '/' && !hash
    if (href === '/recipes') {
      return (
        (pathname === '/recipes' && (!hash || hash === '#trending')) ||
        (pathname === '/' && hash === '#trending')
      )
    }
    return hash === href
  }

  return (
    <header className="site-header">
      <div className="header-inner">
        <Link className="brand" to="/" aria-label="TastyFood home">
          <span>TastyFood</span>
          <LeafIcon className="brand-leaf" />
        </Link>

        <nav
          className={`desktop-nav${menuOpen ? ' mobile-open' : ''}`}
          id="primary-navigation"
          aria-label="Main navigation"
        >
          {navigation.map(([label, href]) => {
            const active = isActive(href)
            const className = `nav-link${active ? ' active' : ''}`
            const linkProps = {
              className,
              'aria-current': active ? 'page' : undefined,
              onClick: () => setMenuOpen(false),
            }

            return href.startsWith('/') ? (
              <Link to={href} key={label} {...linkProps}>
                {label}
              </Link>
            ) : (
              <a href={href} key={label} {...linkProps}>
                {label}
              </a>
            )
          })}
        </nav>

        <div className="header-actions">
          <form
            className="header-search"
            role="search"
            onSubmit={(event) => {
              event.preventDefault()
              onSearch(query)
            }}
          >
            <SearchIcon />
            <input
              type="search"
              placeholder="Search recipes..."
              aria-label="Search recipes"
              value={query}
              onChange={(event) => onQueryChange(event.target.value)}
            />
          </form>
          <button className="icon-button profile-button" type="button" aria-label="Your profile">
            <UserIcon />
          </button>
          <button
            className="icon-button menu-button"
            type="button"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            aria-controls="primary-navigation"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <MenuIcon />
          </button>
        </div>
      </div>
    </header>
  )
}
