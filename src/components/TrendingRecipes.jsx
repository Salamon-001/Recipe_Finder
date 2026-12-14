import React from 'react'
import CategoryBar from './CategoryBar.jsx'
import FilterPanel from './FilterPanel.jsx'
import { CloseIcon, SearchIcon } from './Icons.jsx'
import RecipeCard from './RecipeCard.jsx'
import SearchBar from './SearchBar.jsx'

const filterLabels = {
  category: 'Category',
  cuisine: 'Cuisine',
  diet: 'Diet',
  maxTime: 'Cooking time',
  difficulty: 'Difficulty',
  ingredients: 'In fridge',
}

const timeLabels = {
  15: 'Under 15 min',
  30: 'Under 30 min',
  45: 'Under 45 min',
  60: 'Under 60 min',
}

function getFilterValueLabel(key, value) {
  return key === 'maxTime' ? timeLabels[value] ?? value : value
}

export default function TrendingRecipes({
  recipes,
  categories,
  categoriesLoading = false,
  loading = false,
  error = '',
  query,
  onQueryChange,
  onSearch,
  filters,
  onFilterChange,
  onApplyFilters,
  onResetFilters,
  onClearAll,
  favoriteIds,
  onToggleFavorite,
  hideHeading = false,
}) {
  const [sortBy, setSortBy] = React.useState('popular')
  const searchTerm = query.trim().toLowerCase()

  const availableCuisines = React.useMemo(() => {
    const set = new Set(recipes.map((r) => r.cuisine).filter(Boolean))
    return Array.from(set).sort()
  }, [recipes])

  const matchingRecipes = recipes.filter((recipe) => {
    const ingredientNames = (recipe.ingredients || []).map((i) =>
      typeof i === 'string' ? i : i.name,
    )
    const matchesSearch =
      !searchTerm ||
      [recipe.name, recipe.description, recipe.category, recipe.cuisine, ...ingredientNames]
        .filter(Boolean)
        .join(' ')
        .toLowerCase()
        .includes(searchTerm)

    const matchesCategory =
      !filters.category ||
      recipe.category?.toLowerCase() === filters.category.toLowerCase()
    const matchesCuisine = !filters.cuisine || recipe.cuisine === filters.cuisine
    const matchesDiet = !filters.diet || (recipe.diets || []).includes(filters.diet)
    const matchesTime =
      !filters.maxTime || (recipe.time != null && recipe.time <= Number(filters.maxTime))
    const matchesDifficulty = !filters.difficulty || recipe.difficulty === filters.difficulty

    const fridgeTokens = (filters.ingredients || '')
      .split(',')
      .map((token) => token.trim().toLowerCase())
      .filter(Boolean)
    const matchesFridge =
      fridgeTokens.length === 0 ||
      fridgeTokens.every((token) =>
        ingredientNames.some((ing) => ing.toLowerCase().includes(token)),
      )

    return (
      matchesSearch &&
      matchesCategory &&
      matchesCuisine &&
      matchesDiet &&
      matchesTime &&
      matchesDifficulty &&
      matchesFridge
    )
  })

  const sortedRecipes = [...matchingRecipes].sort((first, second) => {
    if (sortBy === 'name') return first.name.localeCompare(second.name)
    if (sortBy === 'time') {
      const a = first.time ?? Number.MAX_SAFE_INTEGER
      const b = second.time ?? Number.MAX_SAFE_INTEGER
      return a - b
    }
    if (sortBy === 'newest') return (second.added || 0) - (first.added || 0)
    return (second.popularity || 0) - (first.popularity || 0)
  })

  const activeFilters = Object.entries(filters).filter(([, value]) => value)
  const firstActiveFilter = activeFilters[0]

  return (
    <section className="trending-section" id="trending">
      <div className="trending-inner">
        {categoriesLoading && (
          <p className="category-loading" role="status">
            Loading recipe categories...
          </p>
        )}
        <CategoryBar
          categories={categories}
          selectedCategory={filters.category}
          onSelectCategory={(category) => onFilterChange('category', category)}
        />

        {!hideHeading && (
          <div className="section-heading recipe-finder-heading">
            <div>
              <p className="section-eyebrow">YOUR NEXT FAVORITE MEAL</p>
              <h2>Explore Recipes</h2>
            </div>
          </div>
        )}

        <FilterPanel
          filters={filters}
          onChange={onFilterChange}
          onApply={onApplyFilters}
          availableCuisines={availableCuisines}
        >
          <SearchBar
            query={query}
            onQueryChange={onQueryChange}
            onSearch={onSearch}
            className="catalog-search"
            placeholder="Search recipes or ingredients..."
            ariaLabel="Search recipes or ingredients"
          />
        </FilterPanel>

        {activeFilters.length > 0 && (
          <div className="active-filter-row">
            <div className="active-filter-chips" role="group" aria-label="Active filters">
              {activeFilters.map(([key, value]) => (
                <button
                  className="active-filter-chip"
                  type="button"
                  key={key}
                  aria-label={`Remove ${filterLabels[key]} filter: ${getFilterValueLabel(
                    key,
                    value,
                  )}`}
                  onClick={() => onFilterChange(key, '')}
                >
                  <span>
                    {filterLabels[key]}: {getFilterValueLabel(key, value)}
                  </span>
                  <CloseIcon className="active-filter-remove-icon" />
                </button>
              ))}
            </div>
            <button className="clear-active-filters" type="button" onClick={onResetFilters}>
              Clear all
            </button>
          </div>
        )}

        <div className="results-toolbar">
          <div className="results-summary" aria-live="polite" aria-atomic="true">
            <p>
              {loading ? (
                <span>Loading recipes...</span>
              ) : (
                <>
                  <strong>{sortedRecipes.length}</strong>{' '}
                  {sortedRecipes.length === 1 ? 'recipe' : 'recipes'} found
                  {searchTerm && <span> for “{query.trim()}”</span>}
                </>
              )}
            </p>
          </div>
          <label className="sort-control">
            <span>Sort by</span>
            <select
              aria-label="Sort recipes"
              value={sortBy}
              onChange={(event) => setSortBy(event.target.value)}
            >
              <option value="popular">Most popular</option>
              <option value="name">Name (A–Z)</option>
              <option value="time">Quickest</option>
              <option value="newest">Recently added</option>
            </select>
          </label>
        </div>

        {error && (
          <p className="api-notice" role="status">
            {error}
          </p>
        )}

        {loading ? (
          <div className="recipe-grid" aria-busy="true">
            {Array.from({ length: 8 }).map((_, idx) => (
              <div className="recipe-card-skeleton" key={idx}>
                <div className="skeleton-image" />
                <div className="skeleton-line short" />
                <div className="skeleton-line" />
                <div className="skeleton-line medium" />
              </div>
            ))}
          </div>
        ) : sortedRecipes.length > 0 ? (
          <div className="recipe-grid">
            {sortedRecipes.map((recipe) => (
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
            <SearchIcon className="empty-results-icon" />
            <h3>No recipes found</h3>
            <p>
              {firstActiveFilter
                ? `Try removing “${filterLabels[firstActiveFilter[0]]}: ${getFilterValueLabel(
                    firstActiveFilter[0],
                    firstActiveFilter[1],
                  )}” to broaden your results.`
                : 'Try a different search term or clear your search to see more recipes.'}
            </p>
            <div className="empty-results-actions">
              {firstActiveFilter && (
                <button
                  type="button"
                  onClick={() => onFilterChange(firstActiveFilter[0], '')}
                >
                  Remove {filterLabels[firstActiveFilter[0]]}
                </button>
              )}
              <button
                className={firstActiveFilter ? 'secondary' : ''}
                type="button"
                onClick={onClearAll}
              >
                Clear search and filters
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  )
}
