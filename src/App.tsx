import { useState } from 'react'
import { About } from './components/About'
import { ContactCTA } from './components/ContactCTA'
import { Footer } from './components/Footer'
import { FullscreenMenu } from './components/FullscreenMenu'
import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { Philosophy } from './components/Philosophy'
import { Process } from './components/Process'
import { Projects } from './components/Projects'

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  return (
    <>
      <Header onMenuOpen={() => setIsMenuOpen(true)} />
      <FullscreenMenu isOpen={isMenuOpen} onClose={() => setIsMenuOpen(false)} />
      <main>
        <Hero />
        <About />
        <Projects />
        <Philosophy />
        <Process />
        <ContactCTA />
      </main>
      <Footer />
    </>
  )
}
