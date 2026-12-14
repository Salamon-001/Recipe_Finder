import React from 'react'

const quickCategories = ['Chicken', 'Pasta', 'Seafood', 'Dessert', 'Vegetarian', 'Breakfast']

export default function PopularCategories({ selectedCategory, onSelectCategory }) {
  return (
    <div className="popular-categories" id="categories">
      <span className="popular-label">Popular:</span>
      <ul>
        {quickCategories.map((category) => {
          const isSelected = selectedCategory === category
          return (
            <li key={category}>
              <button
                className={isSelected ? 'popular-category active' : 'popular-category'}
                type="button"
                aria-pressed={isSelected}
                onClick={() => onSelectCategory(isSelected ? '' : category)}
              >
                {category}
              </button>
            </li>
          )
        })}
      </ul>
    </div>
  )
}
