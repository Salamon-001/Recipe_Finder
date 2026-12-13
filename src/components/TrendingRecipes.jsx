import React from 'react'
import RecipeCard from './RecipeCard.jsx'
import { ArrowIcon } from './Icons.jsx'

const recipes = [
  {
    name: 'Grilled Chicken',
    time: 30,
    alt: 'Golden grilled chicken with fresh herbs',
    image:
      'https://images.unsplash.com/photo-1532550907401-a500c9a57435?auto=format&fit=crop&w=800&q=85',
  },
  {
    name: 'Creamy Pasta',
    time: 20,
    alt: 'A bowl of spaghetti topped with fresh herbs',
    image:
      'https://images.unsplash.com/photo-1641729928650-d53ca1df0ea6?auto=format&fit=crop&w=800&q=85',
  },
  {
    name: 'Healthy Salad',
    time: 45,
    alt: 'Colorful bowl of fresh vegetables and greens',
    image:
      'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=800&q=85',
  },
  {
    name: 'Berry Breakfast Bowl',
    time: 15,
    alt: 'Breakfast bowl with berries and fruit',
    image:
      'https://images.unsplash.com/photo-1490645935967-10de6ba17061?auto=format&fit=crop&w=800&q=85',
  },
]

export default function TrendingRecipes() {
  return (
    <section className="trending-section" id="trending">
      <div className="trending-inner">
        <div className="section-heading">
          <h2>Trending Recipes</h2>
          <a className="view-all" href="#trending">
            View all <ArrowIcon />
          </a>
        </div>
        <div className="recipe-grid">
          {recipes.map((recipe) => (
            <RecipeCard key={recipe.name} {...recipe} />
          ))}
        </div>
      </div>
    </section>
  )
}
