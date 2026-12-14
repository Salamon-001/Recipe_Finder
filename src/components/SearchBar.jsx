import React from 'react'
import { SearchIcon } from './Icons.jsx'

export default function SearchBar({
  query,
  onQueryChange,
  onSearch,
  className = 'hero-search',
  placeholder = 'Search recipes, ingredients...',
  ariaLabel = 'Search recipes and ingredients',
}) {
  return (
    <form
      className={className}
      role="search"
      aria-label={ariaLabel}
      onSubmit={(event) => {
        event.preventDefault()
        onSearch(query)
      }}
    >
      <SearchIcon className="hero-search-icon" aria-hidden="true" />
      <input
        type="search"
        placeholder={placeholder}
        aria-label={ariaLabel}
        value={query}
        onChange={(event) => onQueryChange(event.target.value)}
      />
      <button type="submit">Search</button>
    </form>
  )
}
