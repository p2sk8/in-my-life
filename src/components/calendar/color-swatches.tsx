import { EVENT_COLORS, EVENT_COLOR_STYLES } from './events'
import type { EventColor } from './events'

interface ColorSwatchesProps {
  /** Radio group name, unique on the page. */
  name: string
  legend: string
  value: EventColor
  onChange: (color: EventColor) => void
}

export function ColorSwatches({
  name,
  legend,
  value,
  onChange,
}: ColorSwatchesProps) {
  return (
    <fieldset className="space-y-1">
      <legend className="text-sm">{legend}</legend>
      <div className="flex flex-wrap gap-3">
        {EVENT_COLORS.map((color) => (
          <input
            key={color}
            type="radio"
            name={name}
            aria-label={color}
            checked={value === color}
            onChange={() => onChange(color)}
            className={`size-7 cursor-pointer appearance-none rounded-full outline-offset-2 outline-base-content checked:outline-2 focus-visible:outline-2 ${EVENT_COLOR_STYLES[color].solid}`}
          />
        ))}
      </div>
    </fieldset>
  )
}
