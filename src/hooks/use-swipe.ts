import { useRef } from 'react'
import type { TouchEvent } from 'react'

const MIN_DISTANCE = 50

/** Horizontal swipe handlers that leave vertical scrolling alone. */
export function useSwipe(onLeft: () => void, onRight: () => void) {
  const start = useRef<{ x: number; y: number } | null>(null)

  return {
    onTouchStart(e: TouchEvent) {
      const { clientX: x, clientY: y } = e.touches[0]
      // A second finger means a pinch, not a swipe.
      start.current = e.touches.length === 1 ? { x, y } : null
    },
    onTouchEnd(e: TouchEvent) {
      if (!start.current) return
      const dx = e.changedTouches[0].clientX - start.current.x
      const dy = e.changedTouches[0].clientY - start.current.y
      start.current = null
      if (Math.abs(dx) < MIN_DISTANCE || Math.abs(dx) < Math.abs(dy) * 1.5) {
        return
      }
      if (dx < 0) onLeft()
      else onRight()
    },
  }
}
