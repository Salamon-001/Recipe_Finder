import React from 'react'

export default function CategoryBar({ categories, selectedCategory, onSelectCategory }) {
  const allCategories = ['All', ...categories]

  return (
    <div className="category-bar" role="group" aria-label="Recipe categories">
      {allCategories.map((category) => {
        const value = category === 'All' ? '' : category
        const isActive = (selectedCategory || '') === value
        return (
          <button
            key={category}
            type="button"
            className={`category-pill${isActive ? ' active' : ''}`}
            aria-pressed={isActive}
            onClick={() => onSelectCategory(value)}
          >
            {category}
          </button>
        )
      })}
    </div>
  )
}
