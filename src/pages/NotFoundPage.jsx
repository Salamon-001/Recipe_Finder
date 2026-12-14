import React from 'react'
import { Link } from 'react-router-dom'

export default function NotFoundPage() {
  return (
    <section className="detail-empty">
      <p className="section-eyebrow">404</p>
      <h1>Page not found</h1>
      <p>The page you are looking for does not exist or has been moved.</p>
      <Link className="primary-button" to="/">
        Back to home
      </Link>
    </section>
  )
}
