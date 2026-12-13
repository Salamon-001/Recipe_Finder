import React from 'react'
import { Link } from 'react-router-dom'
import { LeafIcon, MenuIcon, SearchIcon, UserIcon } from './Icons.jsx'

const navigation = [
  ['Home', '/'],
  ['Recipes', '#trending'],
  ['Categories', '#categories'],
  ['Collections', '#collections'],
  ['Meal Plans', '#meal-plans'],
  ['About', '#about'],
]

export default function Header() {
  return (
    <header className="site-header">
      <div className="header-inner">
        <Link className="brand" to="/" aria-label="TastyFood home">
          <span>TastyFood</span>
          <LeafIcon className="brand-leaf" />
        </Link>

        <nav className="desktop-nav" aria-label="Main navigation">
          {navigation.map(([label, href], index) =>
            index === 0 ? (
              <Link className="nav-link active" to={href} key={label} aria-current="page">
                {label}
              </Link>
            ) : (
              <a className="nav-link" href={href} key={label}>
                {label}
              </a>
            ),
          )}
        </nav>

        <div className="header-actions">
          <label className="header-search">
            <SearchIcon />
            <input type="search" placeholder="Search recipes..." aria-label="Search recipes" />
          </label>
          <button className="icon-button profile-button" type="button" aria-label="Your profile">
            <UserIcon />
          </button>
          <button className="icon-button menu-button" type="button" aria-label="Open menu">
            <MenuIcon />
          </button>
        </div>
      </div>
    </header>
  )
}
