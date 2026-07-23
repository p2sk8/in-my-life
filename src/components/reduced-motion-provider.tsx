import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from 'react'
import { MotionConfig } from 'framer-motion'

const STORAGE_KEY = 'reducedMotion'

interface ReducedMotionContextValue {
  reducedMotion: boolean
  setReducedMotion: (value: boolean) => void
}

const ReducedMotionContext = createContext<ReducedMotionContextValue | null>(
  null,
)

export function useReducedMotion() {
  const ctx = useContext(ReducedMotionContext)
  if (!ctx) {
    return { reducedMotion: false, setReducedMotion: () => {} }
  }
  return ctx
}

function readStoredValue(): boolean {
  try {
    return localStorage.getItem(STORAGE_KEY) === 'true'
  } catch {
    return false
  }
}

export function ReducedMotionProvider({
  children,
}: {
  children: React.ReactNode
}) {
  const [reducedMotion, setReducedMotion] = useState(false)
  const [hydrated, setHydrated] = useState(false)

  useEffect(() => {
    const stored = readStoredValue()
    setReducedMotion(stored)
    document.documentElement.setAttribute('data-reduced-motion', String(stored))
    setHydrated(true)
  }, [])

  const setAndPersist = useCallback((value: boolean) => {
    setReducedMotion(value)
    try {
      localStorage.setItem(STORAGE_KEY, String(value))
    } catch {}
    document.documentElement.setAttribute(
      'data-reduced-motion',
      String(value),
    )
  }, [])

  return (
    <ReducedMotionContext.Provider
      value={{ reducedMotion, setReducedMotion: setAndPersist }}
    >
      <MotionConfig
        reducedMotion={
          !hydrated ? 'user' : reducedMotion ? 'always' : 'user'
        }
      >
        {children}
      </MotionConfig>
    </ReducedMotionContext.Provider>
  )
}
