import React from 'react'
import { Link } from 'react-router-dom'
import { LeafIcon } from './Icons.jsx'

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <div className="footer-brand-block">
          <Link className="brand footer-brand" to="/" aria-label="TastyFood home">
            <span>TastyFood</span>
            <LeafIcon className="brand-leaf" />
          </Link>
          <p className="footer-tagline">Good food, made for real life.</p>
        </div>

        <nav className="footer-nav" aria-label="Footer navigation">
          <Link to="/">Home</Link>
          <Link to="/recipes">Recipes</Link>
          <Link to="/favorites">Favorites</Link>
          <Link to="/about">About</Link>
        </nav>

        <p className="footer-copy">© {new Date().getFullYear()} TastyFood</p>
      </div>
    </footer>
  )
}
