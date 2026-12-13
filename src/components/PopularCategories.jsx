import React from 'react'

const categories = ['Quick Dinner', 'Healthy', 'Vegetarian', 'Desserts', 'Air Fryer']

export default function PopularCategories() {
  return (
    <div className="popular-categories" id="categories">
      <span className="popular-label">Popular:</span>
      <ul>
        {categories.map((category) => (
          <li key={category}>
            <a href="#trending">{category}</a>
          </li>
        ))}
      </ul>
    </div>
  )
}
