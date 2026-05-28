import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

/**
 * Scrolls to top whenever the route changes (e.g. Home → Shop → back → Shop again).
 */
export function ScrollRestoration() {
  const { pathname, search, hash } = useLocation()

  useEffect(() => {
    if (hash) {
      const id = hash.replace('#', '')
      const el = document.getElementById(id)
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' })
        return
      }
    }

    window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
  }, [pathname, search, hash])

  return null
}
