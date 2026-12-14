import React from 'react'

const categories = ['Quick Dinner', 'Healthy', 'Vegetarian', 'Desserts', 'Air Fryer']

export default function PopularCategories({ selectedCategory, onSelectCategory }) {
  return (
    <div className="popular-categories" id="categories">
      <span className="popular-label">Popular:</span>
      <ul>
        {categories.map((category) => (
          <li key={category}>
            <button
              className={selectedCategory === category ? 'popular-category active' : 'popular-category'}
              type="button"
              aria-pressed={selectedCategory === category}
              onClick={() => onSelectCategory(selectedCategory === category ? '' : category)}
            >
              {category}
            </button>
          </li>
        ))}
      </ul>
    </div>
  )
}
