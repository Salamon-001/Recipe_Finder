import React from 'react'
import { ClockIcon, HeartIcon } from './Icons.jsx'

export default function RecipeCard({ name, time, image, alt }) {
  return (
    <article className="recipe-card">
      <div className="recipe-image-wrap">
        <img className="recipe-image" src={image} alt={alt} loading="lazy" />
        <span className="time-badge">
          <ClockIcon />
          {time} MINUTES
        </span>
        <button className="favorite-button" type="button" aria-label={`Save ${name} to favorites`}>
          <HeartIcon />
        </button>
      </div>
      <h3>{name}</h3>
    </article>
  )
}
