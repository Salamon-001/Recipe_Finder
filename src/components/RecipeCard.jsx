import React from 'react'
import { Link } from 'react-router-dom'
import { useFavorites } from '../context/FavoritesContext.jsx'
import { ClockIcon, HeartIcon, StarIcon } from './Icons.jsx'

export default function RecipeCard({ recipe }) {
  const [imgError, setImgError] = React.useState(false)
  const { favoriteIds, toggleFavorite } = useFavorites()
  const {
    id,
    name,
    time,
    image,
    alt,
    cuisine,
    category,
    diets = [],
    difficulty,
    rating,
  } = recipe
  const isFavorite = favoriteIds.has(id)

  const primaryDiet = diets.find(
    (diet) => diet.toLowerCase() !== (category || '').toLowerCase(),
  )

  return (
    <article className="recipe-card">
      <div className="recipe-image-wrap">
        <Link className="recipe-image-link" to={`/recipes/${id}`} aria-label={`View ${name}`}>
          {image && !imgError ? (
            <img
              className="recipe-image"
              src={image}
              alt={alt || name}
              loading="lazy"
              onError={() => setImgError(true)}
            />
          ) : (
            <div className="recipe-image-fallback" aria-hidden="true">
              <span>{name.slice(0, 1)}</span>
            </div>
          )}
        </Link>
        {time != null && (
          <span className="time-badge">
            <ClockIcon />
            {time} min
          </span>
        )}
        <button
          className={`favorite-button${isFavorite ? ' is-active' : ''}`}
          type="button"
          aria-pressed={isFavorite}
          aria-label={isFavorite ? `Remove ${name} from favorites` : `Save ${name} to favorites`}
          onClick={() => toggleFavorite(recipe)}
        >
          <HeartIcon filled={isFavorite} />
        </button>
      </div>

      <Link className="recipe-card-content" to={`/recipes/${id}`}>
        <div className="recipe-card-labels">
          <span>{category || 'Recipe'}</span>
          {primaryDiet && <span className="recipe-diet-tag">{primaryDiet}</span>}
        </div>
        <h3>{name}</h3>
        {(cuisine || difficulty || rating != null) && (
          <div className="recipe-card-meta">
            <span>{cuisine || 'International'}</span>
            <span>{difficulty || ''}</span>
            {rating != null && (
              <span className="recipe-rating" aria-label={`Rated ${rating} out of 5`}>
                <StarIcon />
                {rating}
              </span>
            )}
          </div>
        )}
      </Link>
    </article>
  )
}
