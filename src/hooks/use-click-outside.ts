import { useEffect, useRef } from 'react'

export function useClickOutside<T extends HTMLElement>(
  onClose: () => void,
  enabled = true,
) {
  const ref = useRef<T>(null)

  useEffect(() => {
    if (!enabled) return

    function handleClickOutside(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        onClose()
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [onClose, enabled])

  return ref
}
