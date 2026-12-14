import React from 'react'
import { Link } from 'react-router-dom'
import { HeartIcon } from '../components/Icons.jsx'
import RecipeCard from '../components/RecipeCard.jsx'

export default function FavoritesPage({ favorites, favoriteIds, onToggleFavorite }) {
  return (
    <div className="favorites-page">
      <section className="page-banner">
        <div className="page-banner-inner">
          <p className="section-eyebrow">SAVED COLLECTION</p>
          <h1>Your Favorite Recipes</h1>
          <p>
            {favorites.length > 0
              ? `You have ${favorites.length} saved ${favorites.length === 1 ? 'recipe' : 'recipes'} ready to cook.`
              : 'Save recipes you love while browsing so you can quickly find them here.'}
          </p>
        </div>
      </section>

      <section className="trending-section">
        <div className="trending-inner">
          {favorites.length > 0 ? (
            <div className="recipe-grid">
              {favorites.map((recipe) => (
                <RecipeCard
                  key={recipe.id}
                  recipe={recipe}
                  isFavorite={favoriteIds.has(recipe.id)}
                  onToggleFavorite={onToggleFavorite}
                />
              ))}
            </div>
          ) : (
            <div className="empty-results">
              <div className="empty-favorites-icon">
                <HeartIcon />
              </div>
              <h3>No saved recipes yet</h3>
              <p>
                Tap the heart icon on any recipe card or details page to build your personal
                cookbook.
              </p>
              <Link className="primary-button" to="/recipes">
                Browse Recipes
              </Link>
            </div>
          )}
        </div>
      </section>
    </div>
  )
}
