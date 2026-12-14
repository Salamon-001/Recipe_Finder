import React from 'react'
import { Link } from 'react-router-dom'

const highlights = [
  {
    title: 'Ingredient-first search',
    description:
      'Find dishes using what you already have in your kitchen without sifting through clutter.',
  },
  {
    title: 'Clear everyday filters',
    description:
      'Narrow recipes by meal category, cuisine, dietary preference, cooking time, and difficulty.',
  },
  {
    title: 'Made for real life',
    description:
      'Practical, approachable recipes organized with clean typography and distraction-free cards.',
  },
]

export default function AboutPage() {
  return (
    <div className="about-page">
      <section className="page-banner">
        <div className="page-banner-inner">
          <p className="section-eyebrow">ABOUT TASTYFOOD</p>
          <h1>Simple recipes for everyday cooking</h1>
          <p>
            TastyFood is designed to help home cooks discover approachable, delicious meals quickly
            and without distractions.
          </p>
          <div className="about-banner-actions">
            <Link className="primary-button" to="/recipes">
              Explore recipes
            </Link>
          </div>
        </div>
      </section>

      <section className="about-highlights">
        <div className="about-highlights-inner">
          {highlights.map((item) => (
            <article className="about-card" key={item.title}>
              <h2>{item.title}</h2>
              <p>{item.description}</p>
            </article>
          ))}
        </div>
      </section>
    </div>
  )
}
