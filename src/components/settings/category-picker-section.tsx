import { useCategoryPickerMode } from '../expenses/category-picker-provider'
import type { CategoryPickerMode } from '../expenses/category-picker-provider'
import { Section } from './section'
import { useAppNames } from '#/components/app-names/app-names-provider'

const MODES: { value: CategoryPickerMode; label: string; hint: string }[] = [
  {
    value: 'dropdown',
    label: 'Dropdown',
    hint: 'Quick inline list below the button',
  },
  { value: 'modal', label: 'Modal', hint: 'Full screen-centered popup' },
]

export function CategoryPickerSection() {
  const { mode, setMode } = useCategoryPickerMode()
  const { names } = useAppNames()

  return (
    <Section title={names['expenses-tracker']}>
      <div className="space-y-3">
        <p className="text-sm text-base-content/60">
          Choose how to pick categories when adding or filtering transactions.
        </p>
        <div className="flex gap-3">
          {MODES.map(({ value, label, hint }) => (
            <label
              key={value}
              className={`flex cursor-pointer items-center gap-3 rounded-xl border p-3 transition-all ${
                mode === value
                  ? 'border-primary tint-primary/5'
                  : 'border-base-300 bg-base-100'
              }`}
            >
              <input
                type="radio"
                name="categoryPickerMode"
                className="radio radio-primary radio-sm"
                checked={mode === value}
                onChange={() => setMode(value)}
              />
              <div>
                <p className="text-sm font-medium">{label}</p>
                <p className="text-xs text-base-content/50">{hint}</p>
              </div>
            </label>
          ))}
        </div>
      </div>
    </Section>
  )
}
