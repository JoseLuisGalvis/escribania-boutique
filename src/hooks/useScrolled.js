import { useState, useEffect } from 'react'

/**
 * useScrolled — Returns true when page scrollY exceeds threshold.
 * Used for navbar appearance change on scroll.
 *
 * @param {number} threshold - Scroll distance in px to trigger
 * @returns {boolean}
 */
export function useScrolled(threshold = 60) {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > threshold)
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [threshold])

  return scrolled
}
