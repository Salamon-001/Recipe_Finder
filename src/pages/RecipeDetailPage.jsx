import React from 'react'
import { Link, useParams } from 'react-router-dom'
import {
  CheckIcon,
  ChevronLeftIcon,
  ClockIcon,
  HeartIcon,
  MinusIcon,
  PlayIcon,
  PlusIcon,
  StarIcon,
} from '../components/Icons.jsx'
import RecipeCard from '../components/RecipeCard.jsx'
import { useFavorites } from '../context/FavoritesContext.jsx'
import { recipes as fallbackRecipes } from '../data/recipes.js'
import { useLocalStorage } from '../hooks/useLocalStorage.js'
import { fetchMealById, formatScaledAmount } from '../services/mealApi.js'

function getRelatedRecipes(currentRecipe, allRecipes) {
  if (!currentRecipe) return []
  const currentIngredients = new Set(
    (currentRecipe.ingredients || []).map((i) =>
      (typeof i === 'string' ? i : i.name).toLowerCase(),
    ),
  )

  return allRecipes
    .filter((item) => item.id !== currentRecipe.id)
    .map((item) => {
      let score = 0
      if (item.category && item.category === currentRecipe.category) score += 3
      if (item.cuisine && item.cuisine === currentRecipe.cuisine) score += 2
      const itemIngredients = (item.ingredients || []).map((i) =>
        (typeof i === 'string' ? i : i.name).toLowerCase(),
      )
      for (const ing of itemIngredients) {
        if (currentIngredients.has(ing)) score += 1
      }
      return { item, score }
    })
    .sort((a, b) => b.score - a.score)
    .slice(0, 4)
    .map((entry) => entry.item)
}

const REVIEWS_STORAGE_KEY = 'tastyfood_reviews_v1'
const REVIEW_MIN_LENGTH = 10
const REVIEW_MAX_LENGTH = 500
const REVIEW_AUTHOR_MAX_LENGTH = 40

function validateReview(author, comment) {
  const errors = {}
  const trimmedAuthor = author.trim()
  const trimmedComment = comment.trim()

  if (trimmedAuthor && trimmedAuthor.length < 2) {
    errors.author = 'Enter at least 2 characters, or leave this field blank to post as Guest.'
  } else if (trimmedAuthor.length > REVIEW_AUTHOR_MAX_LENGTH) {
    errors.author = `Your name must be ${REVIEW_AUTHOR_MAX_LENGTH} characters or fewer.`
  }

  if (!trimmedComment) {
    errors.comment = 'Write a review before submitting.'
  } else if (trimmedComment.length < REVIEW_MIN_LENGTH) {
    errors.comment = `Your review must be at least ${REVIEW_MIN_LENGTH} characters.`
  } else if (trimmedComment.length > REVIEW_MAX_LENGTH) {
    errors.comment = `Your review must be ${REVIEW_MAX_LENGTH} characters or fewer.`
  }

  return errors
}

export default function RecipeDetailPage({
  recipes,
  onViewRecipe,
}) {
  const { favorites, favoriteIds, toggleFavorite } = useFavorites()
  const { id } = useParams()
  const cachedRecipe =
    recipes.find((item) => item.id === id) ||
    favorites.find((item) => item.id === id) ||
    fallbackRecipes.find((item) => item.id === id) ||
    null

  const [recipe, setRecipe] = React.useState(cachedRecipe)
  const [loading, setLoading] = React.useState(!cachedRecipe?.isFullDetail)
  const [detailError, setDetailError] = React.useState('')
  const [retryCount, setRetryCount] = React.useState(0)
  const [imgError, setImgError] = React.useState(false)
  const [servings, setServings] = React.useState(cachedRecipe?.servings || 4)
  const [completedSteps, setCompletedSteps] = React.useState(() => new Set())
  const [allReviews, setAllReviews] = useLocalStorage(REVIEWS_STORAGE_KEY, {})
  const [reviewAuthor, setReviewAuthor] = React.useState('')
  const [reviewRating, setReviewRating] = React.useState(5)
  const [reviewComment, setReviewComment] = React.useState('')
  const [reviewTouched, setReviewTouched] = React.useState({ author: false, comment: false })
  const [reviewSuccess, setReviewSuccess] = React.useState('')

  const reviews = Array.isArray(allReviews?.[id]) ? allReviews[id] : []
  const reviewErrors = validateReview(reviewAuthor, reviewComment)
  const isReviewValid = Object.keys(reviewErrors).length === 0

  React.useEffect(() => {
    setImgError(false)
    setCompletedSteps(new Set())

    const initial =
      recipes.find((item) => item.id === id) ||
      favorites.find((item) => item.id === id) ||
      fallbackRecipes.find((item) => item.id === id) ||
      null

    if (initial?.isFullDetail) {
      setRecipe(initial)
      setServings(initial.servings || 4)
      setDetailError('')
      setLoading(false)
      return undefined
    }

    let cancelled = false
    setDetailError('')
    setLoading(true)
    setRecipe(initial)

    fetchMealById(id)
      .then((fetched) => {
        if (cancelled) return
        if (fetched) {
          setRecipe(fetched)
          setServings(fetched.servings || 4)
        }
        setLoading(false)
      })
      .catch(() => {
        if (!cancelled) {
          setDetailError('Unable to load the full recipe details. Check your connection and try again.')
          setLoading(false)
        }
      })

    return () => {
      cancelled = true
    }
  }, [id, recipes, favorites, retryCount])

  React.useEffect(() => {
    if (recipe?.id && onViewRecipe) {
      onViewRecipe(recipe)
    }
  }, [recipe?.id, onViewRecipe])

  if (loading && !recipe) {
    return (
      <section className="recipe-detail">
        <div className="recipe-detail-inner">
          <div className="detail-loading">Loading recipe details...</div>
        </div>
      </section>
    )
  }

  if (!recipe) {
    if (detailError) {
      return (
        <section className="detail-empty" aria-labelledby="detail-error-heading">
          <h1 id="detail-error-heading">Recipe details could not be loaded</h1>
          <p role="alert">{detailError}</p>
          <button
            className="primary-button"
            type="button"
            onClick={() => setRetryCount((count) => count + 1)}
          >
            Try again
          </button>
          <Link to="/recipes">Browse all recipes</Link>
        </section>
      )
    }

    return (
      <section className="detail-empty">
        <h1>Recipe not found</h1>
        <p>We could not find the recipe you were looking for.</p>
        <Link className="primary-button" to="/recipes">
          Browse all recipes
        </Link>
      </section>
    )
  }

  const isFavorite = favoriteIds.has(recipe.id)
  const baseServings = recipe.servings || 4
  const scaleFactor = servings / baseServings
  const ingredients = recipe.ingredients || []
  const instructions = recipe.instructions || []
  const completedCount = completedSteps.size
  const totalSteps = instructions.length
  const progressPercent = totalSteps > 0 ? Math.round((completedCount / totalSteps) * 100) : 0
  const relatedRecipes = getRelatedRecipes(recipe, recipes.length > 0 ? recipes : fallbackRecipes)

  const averageRating =
    reviews.length > 0
      ? (reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length).toFixed(1)
      : recipe.rating

  function handleReviewSubmit(event) {
    event.preventDefault()
    const errors = validateReview(reviewAuthor, reviewComment)
    setReviewTouched({ author: true, comment: true })
    if (Object.keys(errors).length > 0) return

    const newReview = {
      id: `${Date.now()}`,
      author: reviewAuthor.trim() || 'Guest',
      rating: reviewRating,
      comment: reviewComment.trim(),
      createdAt: new Date().toLocaleDateString(),
    }
    const nextReviews = [newReview, ...reviews]
    setAllReviews((prev) => ({ ...(prev || {}), [recipe.id]: nextReviews }))
    setReviewAuthor('')
    setReviewRating(5)
    setReviewComment('')
    setReviewTouched({ author: false, comment: false })
    setReviewSuccess('Your review was saved.')
  }

  function toggleStep(index) {
    setCompletedSteps((current) => {
      const next = new Set(current)
      if (next.has(index)) {
        next.delete(index)
      } else {
        next.add(index)
      }
      return next
    })
  }

  return (
    <article className="recipe-detail">
      <div className="recipe-detail-inner">
        <Link className="back-link" to="/recipes">
          <ChevronLeftIcon />
          <span>Back to recipes</span>
        </Link>

        {detailError && (
          <div className="api-notice detail-error-notice" role="alert">
            <span>{detailError} Showing the recipe information already available.</span>
            <button type="button" onClick={() => setRetryCount((count) => count + 1)}>
              Try again
            </button>
          </div>
        )}

        <div className="recipe-detail-grid">
          <div className="recipe-detail-media">
            {recipe.image && !imgError ? (
              <img
                src={recipe.image}
                alt={recipe.alt || recipe.name}
                onError={() => setImgError(true)}
              />
            ) : (
              <div className="recipe-image-fallback large" aria-hidden="true">
                <span>{recipe.name.slice(0, 1)}</span>
              </div>
            )}
          </div>

          <div className="recipe-detail-info">
            <div className="recipe-detail-badges">
              {recipe.category && <span className="detail-badge">{recipe.category}</span>}
              {(recipe.diets || []).map((diet) => (
                <span className="detail-badge subtle" key={diet}>
                  {diet}
                </span>
              ))}
            </div>

            <h1>{recipe.name}</h1>
            {recipe.description && (
              <p className="recipe-detail-description">{recipe.description}</p>
            )}

            <div className="recipe-detail-stats">
              <div className="stat-item">
                <span className="stat-label">Time</span>
                <span className="stat-value">
                  <ClockIcon /> {recipe.time != null ? `${recipe.time} min` : '—'}
                </span>
              </div>
              <div className="stat-item">
                <span className="stat-label">Servings</span>
                <span className="stat-value">{servings}</span>
              </div>
              <div className="stat-item">
                <span className="stat-label">Difficulty</span>
                <span className="stat-value">{recipe.difficulty || '—'}</span>
              </div>
              <div className="stat-item">
                <span className="stat-label">Cuisine</span>
                <span className="stat-value">{recipe.cuisine || '—'}</span>
              </div>
              <div className="stat-item">
                <span className="stat-label">Rating</span>
                <span className="stat-value stat-rating">
                  <StarIcon />{' '}
                  {averageRating != null
                    ? `${averageRating}${reviews.length > 0 ? ` (${reviews.length})` : ''}`
                    : '—'}
                </span>
              </div>
            </div>

            <div className="recipe-detail-actions">
              <button
                className={`save-recipe-button${isFavorite ? ' is-saved' : ''}`}
                type="button"
                aria-pressed={isFavorite}
                onClick={() => toggleFavorite(recipe)}
              >
                <HeartIcon filled={isFavorite} />
                <span>{isFavorite ? 'Saved to favorites' : 'Save recipe'}</span>
              </button>

              {recipe.youtubeUrl && (
                <a
                  className="youtube-button"
                  href={recipe.youtubeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <PlayIcon />
                  <span>Watch on YouTube</span>
                </a>
              )}
            </div>

            <section className="recipe-ingredients" aria-labelledby="ingredients-heading">
              <div className="ingredients-header">
                <div>
                  <h2 id="ingredients-heading">Ingredients</h2>
                  <p className="servings-reference">Original recipe: {baseServings} servings</p>
                </div>

                <div className="serving-calculator" aria-label="Serving calculator">
                  <span className="serving-label">Servings</span>
                  <div className="serving-controls">
                    <button
                      type="button"
                      aria-label="Decrease servings"
                      disabled={servings <= 1}
                      onClick={() => setServings((s) => Math.max(1, s - 1))}
                    >
                      <MinusIcon />
                    </button>
                    <span className="serving-value" aria-live="polite">
                      {servings}
                    </span>
                    <button
                      type="button"
                      aria-label="Increase servings"
                      disabled={servings >= 24}
                      onClick={() => setServings((s) => Math.min(24, s + 1))}
                    >
                      <PlusIcon />
                    </button>
                  </div>
                  {servings !== baseServings && (
                    <button
                      type="button"
                      className="serving-reset"
                      onClick={() => setServings(baseServings)}
                    >
                      Reset
                    </button>
                  )}
                </div>
              </div>

              {loading ? (
                <p className="detail-muted">Loading ingredients...</p>
              ) : ingredients.length > 0 ? (
                <ul className="ingredient-list">
                  {ingredients.map((item, idx) => {
                    const name = typeof item === 'string' ? item : item.name
                    let quantityText = ''
                    if (typeof item === 'object') {
                      if (item.amount != null) {
                        const scaled = formatScaledAmount(item.amount, scaleFactor)
                        quantityText = item.unit ? `${scaled} ${item.unit}` : scaled
                      } else {
                        quantityText = item.measure || ''
                      }
                    }

                    return (
                      <li key={`${name}-${idx}`}>
                        <span className="ingredient-name">{name}</span>
                        {quantityText && <span className="ingredient-measure">{quantityText}</span>}
                      </li>
                    )
                  })}
                </ul>
              ) : (
                <p className="detail-muted">No ingredient list available for this recipe.</p>
              )}
            </section>
          </div>
        </div>

        <section className="cooking-instructions" aria-labelledby="instructions-heading">
          <div className="instructions-header">
            <div>
              <h2 id="instructions-heading">Cooking Instructions</h2>
              {totalSteps > 0 && (
                <p className="instructions-progress-text" aria-live="polite">
                  {completedCount} of {totalSteps} {totalSteps === 1 ? 'step' : 'steps'} completed
                </p>
              )}
            </div>
            {completedCount > 0 && (
              <button
                type="button"
                className="clear-steps-button"
                onClick={() => setCompletedSteps(new Set())}
              >
                Reset progress
              </button>
            )}
          </div>

          {totalSteps > 0 && (
            <div
              className="instructions-progress-bar"
              role="progressbar"
              aria-valuenow={progressPercent}
              aria-valuemin={0}
              aria-valuemax={100}
            >
              <div
                className="instructions-progress-fill"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
          )}

          {loading ? (
            <p className="detail-muted">Loading cooking instructions...</p>
          ) : totalSteps > 0 ? (
            <ol className="instruction-steps">
              {instructions.map((step, index) => {
                const isDone = completedSteps.has(index)
                return (
                  <li key={index} className={`instruction-step${isDone ? ' is-completed' : ''}`}>
                    <label className="step-label">
                      <input
                        type="checkbox"
                        checked={isDone}
                        onChange={() => toggleStep(index)}
                        aria-label={`Mark step ${index + 1} as completed`}
                      />
                      <span className="step-checkbox" aria-hidden="true">
                        {isDone && <CheckIcon />}
                      </span>
                      <span className="step-number">Step {index + 1}</span>
                      <span className="step-text">{step}</span>
                    </label>
                  </li>
                )
              })}
            </ol>
          ) : (
            <div className="instructions-empty">
              <p>Step-by-step instructions are not available for this recipe.</p>
            </div>
          )}
        </section>

        <section className="recipe-reviews" aria-labelledby="reviews-heading">
          <div className="reviews-header">
            <div>
              <h2 id="reviews-heading">Reviews &amp; Ratings</h2>
              <p className="reviews-subtitle">
                {reviews.length > 0
                  ? `${reviews.length} ${reviews.length === 1 ? 'review' : 'reviews'} · Average ${averageRating} / 5`
                  : 'Be the first to review this recipe.'}
              </p>
            </div>
          </div>

          <form className="review-form" noValidate onSubmit={handleReviewSubmit}>
            <div className="review-form-row">
              <label className="review-field">
                <span>Your name (optional)</span>
                <input
                  type="text"
                  placeholder="Guest"
                  aria-invalid={Boolean(reviewErrors.author && reviewTouched.author)}
                  aria-describedby={
                    reviewErrors.author && reviewTouched.author ? 'review-author-error' : undefined
                  }
                  value={reviewAuthor}
                  onBlur={() => setReviewTouched((current) => ({ ...current, author: true }))}
                  onChange={(e) => {
                    setReviewAuthor(e.target.value)
                    setReviewSuccess('')
                  }}
                />
                {reviewErrors.author && reviewTouched.author && (
                  <span className="review-field-error" id="review-author-error">
                    {reviewErrors.author}
                  </span>
                )}
              </label>

              <div className="review-field">
                <span>Rating</span>
                <div className="star-selector" role="group" aria-label="Select star rating">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      type="button"
                      className={`star-button${star <= reviewRating ? ' active' : ''}`}
                      aria-label={`${star} ${star === 1 ? 'star' : 'stars'}`}
                      aria-pressed={star <= reviewRating}
                      onClick={() => setReviewRating(star)}
                    >
                      <StarIcon />
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <label className="review-field">
              <span>Your review</span>
              <textarea
                rows={3}
                placeholder="Share how this dish turned out or any tips..."
                value={reviewComment}
                aria-required="true"
                aria-invalid={Boolean(reviewErrors.comment && reviewTouched.comment)}
                aria-describedby={
                  reviewErrors.comment && reviewTouched.comment ? 'review-comment-error' : undefined
                }
                onBlur={() => setReviewTouched((current) => ({ ...current, comment: true }))}
                onChange={(e) => {
                  setReviewComment(e.target.value)
                  setReviewSuccess('')
                }}
              />
              {reviewErrors.comment && reviewTouched.comment && (
                <span className="review-field-error" id="review-comment-error">
                  {reviewErrors.comment}
                </span>
              )}
            </label>

            {reviewSuccess && (
              <p className="review-success" role="status" aria-live="polite">
                {reviewSuccess}
              </p>
            )}

            <button className="primary-button" type="submit" disabled={!isReviewValid}>
              Post Review
            </button>
          </form>

          {reviews.length > 0 && (
            <ul className="review-list">
              {reviews.map((rev) => (
                <li className="review-card" key={rev.id}>
                  <div className="review-card-top">
                    <strong>{rev.author}</strong>
                    <span className="review-stars" aria-label={`Rated ${rev.rating} out of 5`}>
                      <StarIcon /> {rev.rating}.0
                    </span>
                  </div>
                  <p>{rev.comment}</p>
                  <span className="review-date">{rev.createdAt}</span>
                </li>
              ))}
            </ul>
          )}
        </section>

        {relatedRecipes.length > 0 && (
          <section className="related-recipes" aria-labelledby="related-heading">
            <div className="section-heading">
              <div>
                <p className="section-eyebrow">YOU MIGHT ALSO LIKE</p>
                <h2 id="related-heading">Related Recipes</h2>
              </div>
            </div>
            <div className="recipe-grid">
              {relatedRecipes.map((rel) => (
                <RecipeCard
                  key={rel.id}
                  recipe={rel}
                />
              ))}
            </div>
          </section>
        )}
      </div>
    </article>
  )
}
