import React from 'react'
import HeroSection from '../components/HeroSection.jsx'
import TrendingRecipes from '../components/TrendingRecipes.jsx'

export default function HomePage({
  recipes,
  categories,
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
    </>
  )
}
