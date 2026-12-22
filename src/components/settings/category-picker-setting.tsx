import { useCategoryPickerMode } from '../expenses/category-picker-provider'
import type { CategoryPickerMode } from '../expenses/category-picker-provider'
import { SettingRow } from './section'
import { useAppNames } from '#/components/app-names/app-names-provider'

const MODES: { value: CategoryPickerMode; label: string; hint: string }[] = [
  { value: 'dropdown', label: 'Dropdown', hint: 'A list below the button' },
  { value: 'modal', label: 'Modal', hint: 'A popup in the middle' },
]

export function CategoryPickerSetting() {
  const { mode, setMode } = useCategoryPickerMode()
  const { names } = useAppNames()

  return (
    <SettingRow
      label="Category picker"
      hint={`How to pick categories in ${names['expenses-tracker']}.`}
    >
      <div className="grid grid-cols-2 gap-2">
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
              <p className="text-xs text-base-content/70">{hint}</p>
            </div>
          </label>
        ))}
      </div>
    </SettingRow>
  )
}
