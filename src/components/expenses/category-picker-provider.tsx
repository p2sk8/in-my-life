import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from 'react'

export type CategoryPickerMode = 'dropdown' | 'modal'

const STORAGE_KEY = 'categoryPickerMode'

interface CategoryPickerContextValue {
  mode: CategoryPickerMode
  setMode: (value: CategoryPickerMode) => void
}

const CategoryPickerContext =
  createContext<CategoryPickerContextValue | null>(null)

export function useCategoryPickerMode() {
  const ctx = useContext(CategoryPickerContext)
  if (!ctx) {
    return { mode: 'dropdown' as CategoryPickerMode, setMode: () => {} }
  }
  return ctx
}

function readStoredValue(): CategoryPickerMode {
  try {
    const stored = localStorage.getItem(STORAGE_KEY)
    if (stored === 'modal') return 'modal'
    return 'dropdown'
  } catch {
    return 'dropdown'
  }
}

export function CategoryPickerProvider({
  children,
}: {
  children: React.ReactNode
}) {
  const [mode, setModeState] = useState<CategoryPickerMode>('dropdown')

  useEffect(() => {
    setModeState(readStoredValue())
  }, [])

  const setAndPersist = useCallback((value: CategoryPickerMode) => {
    setModeState(value)
    try {
      localStorage.setItem(STORAGE_KEY, value)
    } catch {}
  }, [])

  return (
    <CategoryPickerContext.Provider
      value={{ mode, setMode: setAndPersist }}
    >
      {children}
    </CategoryPickerContext.Provider>
  )
}
