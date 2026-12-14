const BASE_URL = 'https://www.themealdb.com/api/json/v1/1'

const DEFAULT_CATEGORIES = [
  'Beef',
  'Chicken',
  'Dessert',
  'Lamb',
  'Miscellaneous',
  'Pasta',
  'Pork',
  'Seafood',
  'Side',
  'Starter',
  'Vegan',
  'Vegetarian',
  'Breakfast',
  'Goat',
]

function parseQuantity(rawMeasure) {
  if (!rawMeasure || typeof rawMeasure !== 'string') {
    return { amount: null, unit: '', original: '' }
  }
  const original = rawMeasure.trim()
  if (!original) return { amount: null, unit: '', original: '' }

  // Match mixed fraction (e.g., "1 1/2 cup"), simple fraction ("1/2 tsp"), or decimal/integer ("2.5 tbsp")
  const match = original.match(/^(\d+\s+\d+\/\d+|\d+\/\d+|\d+(?:\.\d+)?)(.*)$/)
  if (!match) {
    return { amount: null, unit: original, original }
  }

  const numStr = match[1].trim()
  const unit = match[2].trim()
  let amount = null

  if (numStr.includes(' ')) {
    const [whole, frac] = numStr.split(/\s+/)
    const [num, den] = frac.split('/').map(Number)
    if (den) amount = Number(whole) + num / den
  } else if (numStr.includes('/')) {
    const [num, den] = numStr.split('/').map(Number)
    if (den) amount = num / den
  } else {
    amount = Number(numStr)
  }

  return {
    amount: Number.isFinite(amount) ? amount : null,
    unit,
    original,
  }
}

export function formatScaledAmount(amount, factor) {
  if (amount == null || !Number.isFinite(amount)) return ''
  const scaled = amount * factor
  const rounded = Math.round(scaled * 100) / 100
  return Number.isInteger(rounded) ? String(rounded) : String(Number(rounded.toFixed(2)))
}

function parseInstructions(rawInstructions) {
  if (!rawInstructions || typeof rawInstructions !== 'string') return []
  return rawInstructions
    .split(/\r?\n+/)
    .map((line) => line.trim())
    .filter((line) => !/^(?:step\s*)?\d+[.):\-\s]*$/i.test(line))
    .map((line) => line.replace(/^\s*(?:step\s*)?\d+[.):\-\s]+/i, '').trim())
    .filter((line) => line.length > 2)
}

function extractIngredients(meal) {
  const items = []
  for (let i = 1; i <= 20; i += 1) {
    const name = meal[`strIngredient${i}`]?.trim()
    if (!name) continue
    const measureRaw = meal[`strMeasure${i}`]?.trim() || ''
    const parsed = parseQuantity(measureRaw)
    items.push({
      name,
      measure: measureRaw,
      amount: parsed.amount,
      unit: parsed.unit,
    })
  }
  return items
}

function inferDiets(meal) {
  const diets = []
  const cat = meal.strCategory?.toLowerCase() || ''
  const tags = (meal.strTags || '').toLowerCase()
  if (cat === 'vegan' || tags.includes('vegan')) diets.push('Vegan')
  if (cat === 'vegetarian' || cat === 'vegan' || tags.includes('vegetarian')) {
    diets.push('Vegetarian')
  }
  if (tags.includes('gluten-free') || tags.includes('glutenfree')) {
    diets.push('Gluten-free')
  }
  return diets
}

function extractCookingTime(rawInstructions) {
  if (!rawInstructions || typeof rawInstructions !== 'string') return null
  const text = rawInstructions.toLowerCase()
  let totalMinutes = 0
  const regex = /(\d+(?:\.\d+)?)(?:\s*[-–to]+\s*(\d+(?:\.\d+)?))?\s*(hours?|hrs?|minutes?|mins?)\b/gi
  let match

  while ((match = regex.exec(text)) !== null) {
    const first = Number(match[1])
    const second = match[2] ? Number(match[2]) : first
    const avg = (first + second) / 2
    const unit = match[3]
    if (unit.startsWith('h')) {
      // Skip overnight/chill-only long rests > 4 hours from active cooking time
      if (avg <= 4) totalMinutes += avg * 60
    } else {
      totalMinutes += avg
    }
  }

  if (totalMinutes > 0) {
    return Math.max(5, Math.min(240, Math.round(totalMinutes)))
  }
  return null
}

export function normalizeMeal(meal, fallbackCategory = '') {
  const ingredients = extractIngredients(meal)
  const instructions = parseInstructions(meal.strInstructions)
  const category = meal.strCategory || fallbackCategory || 'General'
  const diets = inferDiets(meal)
  const youtubeUrl =
    meal.strYoutube && meal.strYoutube.startsWith('http') ? meal.strYoutube.trim() : ''
  const extractedTime = extractCookingTime(meal.strInstructions)

  return {
    id: String(meal.idMeal),
    name: meal.strMeal || 'Untitled Recipe',
    description: meal.strArea
      ? `${meal.strArea} ${category.toLowerCase()} recipe from TheMealDB.`
      : `${category} recipe from TheMealDB.`,
    image: meal.strMealThumb || '',
    alt: meal.strMeal || 'Recipe dish',
    category,
    cuisine: meal.strArea || '',
    diets,
    time: extractedTime,
    servings: 4,
    difficulty: ingredients.length > 0 ? (ingredients.length <= 7 ? 'Easy' : 'Medium') : '',
    rating: null,
    popularity: Number(meal.idMeal) || 0,
    added: Number(meal.idMeal) || 0,
    ingredients,
    instructions,
    youtubeUrl,
    tags: meal.strTags
      ? meal.strTags
          .split(',')
          .map((t) => t.trim())
          .filter(Boolean)
      : [],
    isFullDetail: Boolean(meal.strInstructions || ingredients.length > 0),
    source: 'api',
  }
}

export async function fetchCategories() {
  try {
    const res = await fetch(`${BASE_URL}/categories.php`)
    if (!res.ok) throw new Error('Failed to load categories')
    const data = await res.json()
    const list = (data.categories || []).map((c) => c.strCategory).filter(Boolean)
    return list.length > 0 ? list : DEFAULT_CATEGORIES
  } catch {
    return DEFAULT_CATEGORIES
  }
}

export async function fetchMeals({ query = '', category = '' } = {}) {
  const trimmedQuery = query.trim()

  if (trimmedQuery) {
    const res = await fetch(`${BASE_URL}/search.php?s=${encodeURIComponent(trimmedQuery)}`)
    if (!res.ok) throw new Error('Failed to search recipes')
    const data = await res.json()
    let meals = (data.meals || []).map((m) => normalizeMeal(m))
    if (category && category !== 'All') {
      meals = meals.filter((m) => m.category.toLowerCase() === category.toLowerCase())
    }
    return meals
  }

  if (category && category !== 'All') {
    const res = await fetch(`${BASE_URL}/filter.php?c=${encodeURIComponent(category)}`)
    if (!res.ok) throw new Error('Failed to load category recipes')
    const data = await res.json()
    return (data.meals || []).map((m) => normalizeMeal(m, category))
  }

  // Default "All" view: fetch a rich initial set from search.php?s=
  const res = await fetch(`${BASE_URL}/search.php?s=`)
  if (!res.ok) throw new Error('Failed to load recipes')
  const data = await res.json()
  return (data.meals || []).map((m) => normalizeMeal(m))
}

export async function fetchMealById(id) {
  const res = await fetch(`${BASE_URL}/lookup.php?i=${encodeURIComponent(id)}`)
  if (!res.ok) throw new Error('Failed to load recipe details')
  const data = await res.json()
  const meal = data.meals?.[0]
  return meal ? normalizeMeal(meal) : null
}

export { DEFAULT_CATEGORIES }
