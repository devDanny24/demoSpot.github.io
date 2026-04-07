import { Analytics } from '@vercel/analytics/react'
import Hero from './components/Hero'
import SocialMedia from './components/SocialMedia'
import Teaser from './components/Teaser'
import VipSection from './components/VipSection'
import FoodShowcase from './components/FoodShowcase'
import Quote from './components/Quote'
import ComingSoon from './components/ComingSoon'

function App() {
  return (
    <div className="min-h-screen">
      <Hero />
      <SocialMedia />
      <Teaser />
      <VipSection />
      <FoodShowcase />
      <Quote />
      <ComingSoon />
      <Analytics />
    </div>
  )
}

export default App
