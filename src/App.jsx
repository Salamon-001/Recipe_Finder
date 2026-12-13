import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Header from './components/Header.jsx'
import HeroSection from './components/HeroSection.jsx'
import TrendingRecipes from './components/TrendingRecipes.jsx'
import Footer from './components/Footer.jsx'

function HomePage() {
  return (
    <>
      <Header />
      <main>
        <HeroSection />
        <TrendingRecipes />
      </main>
      <Footer />
    </>
  )
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="*" element={<HomePage />} />
    </Routes>
  )
}
