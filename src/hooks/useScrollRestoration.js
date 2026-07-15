import { useEffect } from 'react'
import { useLocation, useNavigationType } from 'react-router-dom'

const scrollPositions = new Map()

export function useScrollRestoration() {
  const location = useLocation()
  const navType = useNavigationType()

  useEffect(() => {
    const handleScroll = () => {
      scrollPositions.set(location.key, window.scrollY)
    }
    window.addEventListener('scroll', handleScroll)
    return () => {
      window.removeEventListener('scroll', handleScroll)
      scrollPositions.set(location.key, window.scrollY)
    }
  }, [location.key])

  useEffect(() => {
    if (navType === 'POP' && scrollPositions.has(location.key)) {
      window.scrollTo({ top: scrollPositions.get(location.key), behavior: 'instant' in window ? 'instant' : 'auto' })
    } else {
      window.scrollTo({ top: 0, behavior: 'instant' in window ? 'instant' : 'auto' })
    }
  }, [location.key, navType])
}
