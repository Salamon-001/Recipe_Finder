import { describe, expect, it } from 'vitest'
import { formatScaledAmount, normalizeMeal } from './mealApi.js'

describe('formatScaledAmount', () => {
  it('[unit] scales a mixed decimal to a clean whole number', () => {
    expect(formatScaledAmount(1.5, 2)).toBe('3')
  })

  it('[unit] rounds scaled amounts to two decimal places', () => {
    expect(formatScaledAmount(1, 1 / 3)).toBe('0.33')
  })
})

describe('normalizeMeal', () => {
  it('[unit] maps API ingredients and numbered instructions into app data', () => {
    const recipe = normalizeMeal({
      idMeal: '52772',
      strMeal: 'Chicken Curry',
      strCategory: 'Chicken',
      strArea: 'Indian',
      strInstructions: '1. Brown the chicken.\nStep 2: Add the sauce.',
      strIngredient1: 'Chicken',
      strMeasure1: '2 cups',
      strIngredient2: 'Garlic',
      strMeasure2: '1 clove',
      strMealThumb: 'https://example.test/chicken-curry.jpg',
    })

    expect(recipe).toMatchObject({
      id: '52772',
      name: 'Chicken Curry',
      category: 'Chicken',
      cuisine: 'Indian',
      ingredients: [
        { name: 'Chicken', measure: '2 cups', amount: 2, unit: 'cups' },
        { name: 'Garlic', measure: '1 clove', amount: 1, unit: 'clove' },
      ],
      instructions: ['Brown the chicken.', 'Add the sauce.'],
    })
  })
})
