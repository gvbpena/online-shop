import { useEffect, type RefObject } from 'react'

const OFFSET_VAR = '--app-notifications-top'

/** Keeps toast stack flush below the measured header region. */
export function useNotificationsOffset(
  ref: RefObject<HTMLElement | null>,
  enabled = true,
) {
  useEffect(() => {
    if (!enabled) return

    const el = ref.current
    if (!el) return

    const update = () => {
      const { bottom } = el.getBoundingClientRect()
      document.documentElement.style.setProperty(
        OFFSET_VAR,
        `${Math.max(bottom, 0) + 10}px`,
      )
    }

    update()

    const ro = new ResizeObserver(update)
    ro.observe(el)
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)

    return () => {
      ro.disconnect()
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
      document.documentElement.style.removeProperty(OFFSET_VAR)
    }
  }, [ref, enabled])
}
