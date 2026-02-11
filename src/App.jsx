import { useState, useEffect } from 'react'
import Hero from './components/Hero'
import SocialMedia from './components/SocialMedia'
import Details from './components/Details'
import Footer from './components/Footer'

function App() {
  return (
    <div className="min-h-screen bg-neutral-50">
      <Hero />
      <SocialMedia />
      <Details />
      <Footer />
    </div>
  )
}

export default App
