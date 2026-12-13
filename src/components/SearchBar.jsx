import React from 'react'
import { SearchIcon } from './Icons.jsx'

export default function SearchBar() {
  return (
    <form className="hero-search" role="search" onSubmit={(event) => event.preventDefault()}>
      <SearchIcon className="hero-search-icon" />
      <input type="search" placeholder="Search recipes, ingredients..." aria-label="Search recipes and ingredients" />
      <button type="submit">Search</button>
    </form>
  )
}
