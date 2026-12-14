import React from 'react'
import PopularCategories from './PopularCategories.jsx'
import SearchBar from './SearchBar.jsx'

export default function HeroSection({
  query,
  onQueryChange,
  onSearch,
  selectedCategory,
  onSelectCategory,
}) {
  return (
    <section className="hero-section">
      <div className="hero-inner">
        <div className="hero-copy">
          <h1>
            Delicious Recipes
            <br />
            <span className="hero-title-line">
              Made for <em>Real Life</em>
            </span>
          </h1>
          <p>
            Discover easy, tasty and inspiring recipes for every mood, occasion and skill level.
          </p>
          <SearchBar query={query} onQueryChange={onQueryChange} onSearch={onSearch} />
          <PopularCategories
            selectedCategory={selectedCategory}
            onSelectCategory={onSelectCategory}
          />
        </div>

        <div className="hero-photo-wrap">
          <img
            className="hero-photo"
            src="https://images.unsplash.com/photo-1671523557969-14e564017d09?auto=format&fit=crop&w=1200&q=85"
            alt="A bowl of pasta with cherry tomatoes and fresh basil"
          />
          <span className="hero-decoration" aria-hidden="true" />
        </div>
      </div>
    </section>
  )
}
