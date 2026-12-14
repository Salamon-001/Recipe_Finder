import React from 'react'
import { Route, Routes } from 'react-router-dom'
import { initialFilters } from './components/FilterPanel.jsx'
import Header from './components/Header.jsx'
import HeroSection from './components/HeroSection.jsx'
import TrendingRecipes from './components/TrendingRecipes.jsx'
import Footer from './components/Footer.jsx'

function HomePage() {
  const [query, setQuery] = React.useState('')
  const [filters, setFilters] = React.useState(initialFilters)

  function updateFilter(name, value) {
    setFilters((currentFilters) => ({ ...currentFilters, [name]: value }))
  }

  function clearFilters() {
    setFilters(initialFilters)
  }

  function applyFilters(nextFilters) {
    setFilters(nextFilters)
  }

  function clearAll() {
    setQuery('')
    clearFilters()
  }

  function showResults() {
    document.getElementById('trending')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <>
      <Header query={query} onQueryChange={setQuery} onSearch={showResults} />
      <main>
        <HeroSection
          query={query}
          onQueryChange={setQuery}
          onSearch={showResults}
          selectedCategory={filters.category}
          onSelectCategory={(category) => {
            updateFilter('category', category)
            showResults()
          }}
        />
        <TrendingRecipes
          query={query}
          onQueryChange={setQuery}
          onSearch={showResults}
          filters={filters}
          onFilterChange={updateFilter}
          onApplyFilters={applyFilters}
          onResetFilters={clearFilters}
          onClearAll={clearAll}
        />
      </main>
      <Footer />
    </>
  )
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/recipes" element={<HomePage />} />
      <Route path="*" element={<HomePage />} />
    </Routes>
  )
}
