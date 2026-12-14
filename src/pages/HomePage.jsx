import React from 'react'
import HeroSection from '../components/HeroSection.jsx'
import RecipeCard from '../components/RecipeCard.jsx'
import TrendingRecipes from '../components/TrendingRecipes.jsx'

export default function HomePage({
  recipes,
  categories,
  categoriesLoading,
  loading,
  error,
  query,
  onQueryChange,
  filters,
  onFilterChange,
  onApplyFilters,
  onResetFilters,
  onClearAll,
  favoriteIds,
  onToggleFavorite,
  recentlyViewed = [],
}) {
  function scrollToCatalog() {
    document.getElementById('trending')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <>
      <HeroSection
        query={query}
        onQueryChange={onQueryChange}
        onSearch={scrollToCatalog}
        selectedCategory={filters.category}
        onSelectCategory={(category) => {
          onFilterChange('category', category)
          scrollToCatalog()
        }}
      />
      <TrendingRecipes
        recipes={recipes}
        categories={categories}
        categoriesLoading={categoriesLoading}
        loading={loading}
        error={error}
        query={query}
        onQueryChange={onQueryChange}
        onSearch={scrollToCatalog}
        filters={filters}
        onFilterChange={onFilterChange}
        onApplyFilters={onApplyFilters}
        onResetFilters={onResetFilters}
        onClearAll={onClearAll}
        favoriteIds={favoriteIds}
        onToggleFavorite={onToggleFavorite}
      />

      {recentlyViewed.length > 0 && (
        <section className="recently-viewed-section" aria-labelledby="recent-heading">
          <div className="trending-inner">
            <div className="section-heading">
              <div>
                <p className="section-eyebrow">PICK UP WHERE YOU LEFT OFF</p>
                <h2 id="recent-heading">Recently Viewed</h2>
              </div>
            </div>
            <div className="recipe-grid">
              {recentlyViewed.map((recipe) => (
                <RecipeCard
                  key={recipe.id}
                  recipe={recipe}
                  isFavorite={favoriteIds.has(recipe.id)}
                  onToggleFavorite={onToggleFavorite}
                />
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  )
}
