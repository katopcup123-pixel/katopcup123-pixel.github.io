import { useEffect, useState } from 'react'
import { Navbar } from '@/components/Navbar'
import { Footer } from '@/components/Footer'
import { HeroSection } from '@/sections/HeroSection'
import { AboutSection } from '@/sections/AboutSection'
import { StructureStaffSection } from '@/sections/StructureStaffSection'
import { NewsItaSection } from '@/sections/NewsItaSection'
import { ServicesSupervisionSection } from '@/sections/ServicesSupervisionSection'
import { ContactChatSection } from '@/sections/ContactChatSection'

export function App() {
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    if (typeof window === 'undefined') return 'light'
    const stored = window.localStorage.getItem('bpp-theme')
    return stored === 'dark' ? 'dark' : 'light'
  })

  useEffect(() => {
    const root = document.documentElement
    root.classList.toggle('dark', theme === 'dark')
    window.localStorage.setItem('bpp-theme', theme)
  }, [theme])

  const handleToggleTheme = () => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'))
  }

  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground">
      <Navbar theme={theme} onToggleTheme={handleToggleTheme} />
      <main id="main-content" className="flex-1">
        <HeroSection />
        <AboutSection />
        <StructureStaffSection />
        <NewsItaSection />
        <ServicesSupervisionSection />
        <ContactChatSection />
      </main>
      <Footer />
    </div>
  )
}

export default App
