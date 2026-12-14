import React from 'react'
import { useLocalStorage } from '../hooks/useLocalStorage.js'

const FAVORITES_STORAGE_KEY = 'tastyfood_favorites_v1'
const FavoritesContext = React.createContext(null)

export function FavoritesProvider({ children }) {
  const [favorites, setFavorites] = useLocalStorage(FAVORITES_STORAGE_KEY, [])
  const favoriteIds = React.useMemo(
    () => new Set(favorites.map((recipe) => recipe.id)),
    [favorites],
  )

  const toggleFavorite = React.useCallback((recipe) => {
    if (!recipe?.id) return
    setFavorites((current) => {
      const exists = current.some((item) => item.id === recipe.id)
      return exists
        ? current.filter((item) => item.id !== recipe.id)
        : [recipe, ...current]
    })
  }, [setFavorites])

  const value = React.useMemo(
    () => ({ favorites, favoriteIds, toggleFavorite }),
    [favorites, favoriteIds, toggleFavorite],
  )

  return <FavoritesContext.Provider value={value}>{children}</FavoritesContext.Provider>
}

export function useFavorites() {
  const context = React.useContext(FavoritesContext)
  if (!context) {
    throw new Error('useFavorites must be used within a FavoritesProvider')
  }
  return context
}
