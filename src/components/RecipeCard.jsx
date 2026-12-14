import React from 'react'
import { ClockIcon, HeartIcon } from './Icons.jsx'

export default function RecipeCard({ name, time, image, alt, cuisine, category, diets, difficulty, rating }) {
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
      <div className="recipe-card-content">
        <div className="recipe-card-labels">
          <span>{category}</span>
          {diets.includes('Vegan') && <span>Vegan</span>}
        </div>
        <h3>{name}</h3>
        <div className="recipe-card-meta">
          <span>{cuisine}</span>
          <span>{difficulty}</span>
          <span className="recipe-rating" aria-label={`Rated ${rating} out of 5`}>
            ★ {rating}
          </span>
        </div>
      </div>
    </article>
  )
}
