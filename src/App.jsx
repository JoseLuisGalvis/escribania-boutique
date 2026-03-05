import { useEffect } from 'react'
import AOS from 'aos'
import { useScrollSpy } from '@/hooks/useScrollSpy'
import { NAV_LINKS } from '@/constants/navigation'
import MainLayout from '@/components/layout/MainLayout'
import HomePage from '@/pages/HomePage'

/**
 * App — Root component.
 * Responsibilities:
 *  - Initialize AOS on mount
 *  - Provide active section to layout via scroll spy
 *  - Compose layout + page
 */
function App() {
  const sectionIds = NAV_LINKS.map((l) => l.href.replace('#', ''))
  const activeSection = useScrollSpy(sectionIds)

  useEffect(() => {
    AOS.init({
      duration: 700,
      easing: 'ease-out-cubic',
      once: true,
      offset: 80,
    })
  }, [])

  return (
    <MainLayout activeSection={activeSection}>
      <HomePage />
    </MainLayout>
  )
}

export default App
