import { useRef } from 'react'

/**
 * Handlers that call `onLongPress` after the pointer is held still. The click
 * that follows the release is swallowed, so the press does not also tap.
 */
export function useLongPress(onLongPress: () => void, ms = 500) {
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null)
  const start = useRef({ x: 0, y: 0 })
  const fired = useRef(false)

  const cancel = () => {
    if (timer.current) clearTimeout(timer.current)
    timer.current = null
  }

  return {
    onPointerDown: (e: React.PointerEvent) => {
      fired.current = false
      cancel()
      // Holding a text field selects or pastes text.
      if ((e.target as Element).closest('input, textarea, select')) return
      start.current = { x: e.clientX, y: e.clientY }
      timer.current = setTimeout(() => {
        fired.current = true
        onLongPress()
      }, ms)
    },
    onPointerMove: (e: React.PointerEvent) => {
      const moved = Math.hypot(
        e.clientX - start.current.x,
        e.clientY - start.current.y,
      )
      if (moved > 8) cancel()
    },
    onPointerUp: cancel,
    onPointerCancel: cancel,
    onPointerLeave: cancel,
    onClickCapture: (e: React.MouseEvent) => {
      if (fired.current) {
        fired.current = false
        e.preventDefault()
        e.stopPropagation()
      }
    },
  }
}
