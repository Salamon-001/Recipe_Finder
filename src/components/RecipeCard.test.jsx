import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import { describe, expect, it } from 'vitest'
import { FavoritesProvider } from '../context/FavoritesContext.jsx'
import RecipeCard from './RecipeCard.jsx'

const recipe = {
  id: '52772',
  name: 'Chicken Curry',
  category: 'Chicken',
  cuisine: 'Indian',
  time: 35,
  image: 'https://example.test/chicken-curry.jpg',
  alt: 'Chicken curry in a bowl',
  diets: [],
}

function renderRecipeCard() {
  return render(
    <MemoryRouter>
      <FavoritesProvider>
        <RecipeCard recipe={recipe} />
      </FavoritesProvider>
    </MemoryRouter>,
  )
}

describe('RecipeCard', () => {
  it('[component] displays recipe details and a labeled favorite control', () => {
    renderRecipeCard()

    expect(screen.getByRole('heading', { name: 'Chicken Curry' })).toBeInTheDocument()
    expect(screen.getByRole('img', { name: 'Chicken curry in a bowl' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Save Chicken Curry to favorites' })).toHaveAttribute(
      'aria-pressed',
      'false',
    )
  })

  it('[interaction] adds and removes a favorite and persists each state', async () => {
    const user = userEvent.setup()
    renderRecipeCard()

    await user.click(screen.getByRole('button', { name: 'Save Chicken Curry to favorites' }))
    await waitFor(() => {
      expect(JSON.parse(window.localStorage.getItem('tastyfood_favorites_v1'))).toHaveLength(1)
    })
    expect(screen.getByRole('button', { name: 'Remove Chicken Curry from favorites' })).toHaveAttribute(
      'aria-pressed',
      'true',
    )

    await user.click(screen.getByRole('button', { name: 'Remove Chicken Curry from favorites' }))
    await waitFor(() => {
      expect(JSON.parse(window.localStorage.getItem('tastyfood_favorites_v1'))).toEqual([])
    })
  })
})
