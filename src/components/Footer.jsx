import React from 'react'
import { LeafIcon } from './Icons.jsx'

export default function Footer() {
  return (
    <footer className="site-footer" id="about">
      <a className="brand footer-brand" href="/" aria-label="TastyFood home">
        <span>TastyFood</span>
        <LeafIcon className="brand-leaf" />
      </a>
      <p>Good food, made for real life.</p>
    </footer>
  )
}
