import { useEffect, useState } from 'react'
import { FloatingSupportChat } from '@/components/FloatingSupportChat'
import { WindowShell } from '@/components/WindowShell'
import { usePageRoute } from '@/lib/router'
import { HomePage } from '@/pages/HomePage'
import { AboutPage } from '@/pages/AboutPage'
import { StaffPage } from '@/pages/StaffPage'
import { StructurePage } from '@/pages/StructurePage'
import { NewsItaPage } from '@/pages/NewsItaPage'
import { ServicesPage } from '@/pages/ServicesPage'
import { SupervisionPage } from '@/pages/SupervisionPage'
import { ContactPage } from '@/pages/ContactPage'

export function App() {
  const { activePage, navigate } = usePageRoute()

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
    <WindowShell
      activePage={activePage}
      onNavigate={navigate}
      theme={theme}
      onToggleTheme={handleToggleTheme}
    >
      {activePage === 'home' && <HomePage onNavigate={navigate} />}
      {activePage === 'about' && <AboutPage />}
      {activePage === 'staff' && <StaffPage />}
      {activePage === 'structure' && <StructurePage />}
      {activePage === 'news' && <NewsItaPage onNavigate={navigate} />}
      {activePage === 'services' && <ServicesPage />}
      {activePage === 'supervision' && <SupervisionPage />}
      {activePage === 'contact' && <ContactPage />}
      <FloatingSupportChat />
    </WindowShell>
  )
}

export default App
