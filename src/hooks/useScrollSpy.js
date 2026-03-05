import { useState, useEffect } from 'react'

/**
 * useScrollSpy — Returns the id of the section currently in view.
 * Follows Single Responsibility Principle: only scroll detection logic here.
 *
 * @param {string[]} sectionIds - Array of section element ids (without #)
 * @param {number}   offset     - Px offset from top to trigger activation
 * @returns {string} activeSection id
 */
export function useScrollSpy(sectionIds, offset = 100) {
  const [activeSection, setActiveSection] = useState('')

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY + offset

      // Find the last section whose top is above the offset threshold
      const current = sectionIds.reduce((acc, id) => {
        const el = document.getElementById(id)
        if (!el) return acc
        return el.offsetTop <= scrollY ? id : acc
      }, '')

      setActiveSection(current)
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    handleScroll() // Run once on mount

    return () => window.removeEventListener('scroll', handleScroll)
  }, [sectionIds, offset])

  return activeSection
}
