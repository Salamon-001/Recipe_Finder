import React from 'react'
import { Route, Routes, useLocation } from 'react-router-dom'
import { initialFilters } from './components/FilterPanel.jsx'
import Footer from './components/Footer.jsx'
import Header from './components/Header.jsx'
import { recipes as fallbackRecipes } from './data/recipes.js'
import { useLocalStorage } from './hooks/useLocalStorage.js'
import AboutPage from './pages/AboutPage.jsx'
import FavoritesPage from './pages/FavoritesPage.jsx'
import HomePage from './pages/HomePage.jsx'
import NotFoundPage from './pages/NotFoundPage.jsx'
import RecipeDetailPage from './pages/RecipeDetailPage.jsx'
import RecipesPage from './pages/RecipesPage.jsx'
import { DEFAULT_CATEGORIES, fetchCategories, fetchMeals } from './services/mealApi.js'

const FAVORITES_STORAGE_KEY = 'tastyfood_favorites_v1'
const RECENT_STORAGE_KEY = 'tastyfood_recent_v1'

function ScrollToTop() {
  const location = useLocation()
  const { pathname } = location

  React.useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])

  React.useEffect(() => {
    const routeTitles = {
      '/': 'Home',
      '/recipes': 'Explore Recipes',
      '/favorites': 'Favorite Recipes',
      '/about': 'About',
    }
    const isRecipeDetail = /^\/recipes\/[^/]+$/.test(pathname)
    const pageTitle = routeTitles[pathname] || (isRecipeDetail ? 'Recipe Details' : 'Page Not Found')
    document.title = `${pageTitle} | TastyFood`
  }, [pathname])

  return null
}

export default function App() {
  const [query, setQuery] = React.useState('')
  const [filters, setFilters] = React.useState(initialFilters)
  const [categories, setCategories] = React.useState(DEFAULT_CATEGORIES)
  const [recipes, setRecipes] = React.useState(fallbackRecipes)
  const [loading, setLoading] = React.useState(true)
  const [apiError, setApiError] = React.useState('')
  const [favorites, setFavorites] = useLocalStorage(FAVORITES_STORAGE_KEY, [])
  const [recentlyViewed, setRecentlyViewed] = useLocalStorage(RECENT_STORAGE_KEY, [])

  const favoriteIds = React.useMemo(
    () => new Set(favorites.map((item) => item.id)),
    [favorites],
  )

  React.useEffect(() => {
    let cancelled = false
    fetchCategories().then((list) => {
      if (!cancelled && list.length > 0) setCategories(list)
    })
    return () => {
      cancelled = true
    }
  }, [])

  React.useEffect(() => {
    let cancelled = false
    const timer = setTimeout(() => {
      setLoading(true)
      setApiError('')
      fetchMeals({ query, category: filters.category })
        .then((meals) => {
          if (cancelled) return
          setRecipes(meals)
          setLoading(false)
        })
        .catch(() => {
          if (cancelled) return
          setRecipes(fallbackRecipes)
          setApiError('Unable to reach recipe API right now. Showing offline sample recipes.')
          setLoading(false)
        })
    }, 220)

    return () => {
      cancelled = true
      clearTimeout(timer)
    }
  }, [query, filters.category])

  function updateFilter(name, value) {
    setFilters((currentFilters) => ({ ...currentFilters, [name]: value }))
  }

  function clearFilters() {
    setFilters(initialFilters)
  }

  function applyFilters(nextFilters) {
    setFilters(nextFilters)
  }

  function clearAll() {
    setQuery('')
    clearFilters()
  }

  function toggleFavorite(recipe) {
    if (!recipe || !recipe.id) return
    setFavorites((current) => {
      const exists = current.some((item) => item.id === recipe.id)
      if (exists) {
        return current.filter((item) => item.id !== recipe.id)
      }
      return [recipe, ...current]
    })
  }

  const recordRecentlyViewed = React.useCallback((recipe) => {
    if (!recipe || !recipe.id) return
    setRecentlyViewed((current) => {
      const filtered = current.filter((item) => item.id !== recipe.id)
      return [recipe, ...filtered].slice(0, 4)
    })
  }, [])

  const catalogProps = {
    recipes,
    categories,
    loading,
    error: apiError,
    query,
    onQueryChange: setQuery,
    filters,
    onFilterChange: updateFilter,
    onApplyFilters: applyFilters,
    onResetFilters: clearFilters,
    onClearAll: clearAll,
    favoriteIds,
    onToggleFavorite: toggleFavorite,
  }

  return (
    <div className="app-shell">
      <ScrollToTop />
      <a className="skip-link" href="#main-content">Skip to main content</a>
      <Header query={query} onQueryChange={setQuery} favoritesCount={favorites.length} />
      <main className="site-main" id="main-content" tabIndex={-1}>
        <p className="sr-only" role="status" aria-live="polite" aria-atomic="true" key={location.pathname}>
          {location.pathname === '/' ? 'Home' : location.pathname.startsWith('/recipes/') ? 'Recipe details' : location.pathname.slice(1).replaceAll('-', ' ')} page loaded
        </p>
        <Routes>
          <Route
            path="/"
            element={<HomePage {...catalogProps} recentlyViewed={recentlyViewed} />}
          />
          <Route path="/recipes" element={<RecipesPage {...catalogProps} />} />
          <Route
            path="/favorites"
            element={
              <FavoritesPage
                favorites={favorites}
                favoriteIds={favoriteIds}
                onToggleFavorite={toggleFavorite}
              />
            }
          />
          <Route
            path="/recipes/:id"
            element={
              <RecipeDetailPage
                recipes={recipes}
                favorites={favorites}
                favoriteIds={favoriteIds}
                onToggleFavorite={toggleFavorite}
                onViewRecipe={recordRecentlyViewed}
              />
            }
          />
          <Route path="/about" element={<AboutPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>
      <Footer />
    </div>
  )
}
