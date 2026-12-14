import React from 'react'
import TrendingRecipes from '../components/TrendingRecipes.jsx'

export default function RecipesPage({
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
}) {
  return (
    <div className="recipes-page">
      <section className="page-banner">
        <div className="page-banner-inner">
          <p className="section-eyebrow">RECIPE CATALOG</p>
          <h1>Explore All Recipes</h1>
          <p>
            Browse by category, search by dish or ingredient, and refine with cuisine, diet, or
            time filters.
          </p>
        </div>
      </section>

      <TrendingRecipes
        recipes={recipes}
        categories={categories}
        categoriesLoading={categoriesLoading}
        loading={loading}
        error={error}
        query={query}
        onQueryChange={onQueryChange}
        onSearch={() => {}}
        filters={filters}
        onFilterChange={onFilterChange}
        onApplyFilters={onApplyFilters}
        onResetFilters={onResetFilters}
        onClearAll={onClearAll}
        favoriteIds={favoriteIds}
        onToggleFavorite={onToggleFavorite}
        hideHeading
      />
    </div>
  )
}
