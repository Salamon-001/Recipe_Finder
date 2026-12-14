import React from 'react'
import { Route, Routes, useLocation } from 'react-router-dom'
import { initialFilters } from './components/FilterPanel.jsx'
import Footer from './components/Footer.jsx'
import Header from './components/Header.jsx'
import { recipes as fallbackRecipes } from './data/recipes.js'
import AboutPage from './pages/AboutPage.jsx'
import FavoritesPage from './pages/FavoritesPage.jsx'
import HomePage from './pages/HomePage.jsx'
import NotFoundPage from './pages/NotFoundPage.jsx'
import RecipeDetailPage from './pages/RecipeDetailPage.jsx'
import RecipesPage from './pages/RecipesPage.jsx'
import { DEFAULT_CATEGORIES, fetchCategories, fetchMeals } from './services/mealApi.js'

const FAVORITES_STORAGE_KEY = 'tastyfood_favorites_v1'
const RECENT_STORAGE_KEY = 'tastyfood_recent_v1'

function loadStoredList(key) {
  try {
    const raw = localStorage.getItem(key)
    if (!raw) return []
    const parsed = JSON.parse(raw)
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}

function ScrollToTop() {
  const { pathname } = useLocation()

  React.useEffect(() => {
    window.scrollTo(0, 0)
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
  const [favorites, setFavorites] = React.useState(() => loadStoredList(FAVORITES_STORAGE_KEY))
  const [recentlyViewed, setRecentlyViewed] = React.useState(() => loadStoredList(RECENT_STORAGE_KEY))

  const favoriteIds = React.useMemo(
    () => new Set(favorites.map((item) => item.id)),
    [favorites],
  )

  React.useEffect(() => {
    try {
      localStorage.setItem(FAVORITES_STORAGE_KEY, JSON.stringify(favorites))
    } catch {
      // Ignore storage quota errors
    }
  }, [favorites])

  React.useEffect(() => {
    try {
      localStorage.setItem(RECENT_STORAGE_KEY, JSON.stringify(recentlyViewed))
    } catch {
      // Ignore storage quota errors
    }
  }, [recentlyViewed])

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
      <Header query={query} onQueryChange={setQuery} favoritesCount={favorites.length} />
      <main className="site-main">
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
