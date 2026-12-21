import { useQuery } from '@tanstack/react-query'
import { calendarEventsQueryOptions } from '#/queries/calendar-events'
import { calendarTagsQueryOptions } from '#/queries/calendar-tags'
import { EVENT_COLORS, colorPaint, isCustomColor } from './events'
import type { EventColor } from './events'

const MAX_HISTORY = 8
const SWATCH =
  'size-7 cursor-pointer appearance-none rounded-full outline-offset-2 outline-base-content checked:outline-2 focus-visible:outline-2'

interface ColorSwatchesProps {
  /** Radio group name, unique on the page. */
  name: string
  legend: string
  value: EventColor
  onChange: (color: EventColor) => void
}

/** Custom colors already used on events and tags, newest first. */
function useColorHistory(): `#${string}`[] {
  const { data: events = [] } = useQuery(calendarEventsQueryOptions)
  const { data: tags = [] } = useQuery(calendarTagsQueryOptions)
  const used = [
    ...[...events].sort((a, b) => b.id - a.id).map((e) => e.color),
    ...[...tags].sort((a, b) => b.id - a.id).map((t) => t.color),
  ]
  const unique = new Set<`#${string}`>()
  for (const color of used) {
    if (isCustomColor(color)) unique.add(color.toLowerCase() as `#${string}`)
  }
  return [...unique].slice(0, MAX_HISTORY)
}

export function ColorSwatches({
  name,
  legend,
  value,
  onChange,
}: ColorSwatchesProps) {
  const history = useColorHistory()
  const custom = isCustomColor(value)

  return (
    <fieldset className="space-y-2">
      <legend className="text-sm">{legend}</legend>

      <div className="space-y-1">
        <p className="text-xs text-base-content/60">Themed</p>
        <div className="flex flex-wrap gap-3">
          {EVENT_COLORS.map((color) => (
            <input
              key={color}
              type="radio"
              name={name}
              aria-label={color}
              checked={value === color}
              onChange={() => onChange(color)}
              className={`${SWATCH} ${colorPaint(color, 'solid').className}`}
            />
          ))}
        </div>
      </div>

      <div className="space-y-1">
        <p className="text-xs text-base-content/60">Custom</p>
        <div className="flex flex-wrap gap-3">
          <input
            type="color"
            aria-label="Custom color"
            value={custom ? value : '#8b5cf6'}
            onChange={(e) => onChange(e.target.value as EventColor)}
            className={`${SWATCH} border-0 bg-transparent p-0 [&::-moz-color-swatch]:rounded-full [&::-moz-color-swatch]:border-0 [&::-webkit-color-swatch-wrapper]:p-0 [&::-webkit-color-swatch]:rounded-full [&::-webkit-color-swatch]:border-0 ${
              custom ? 'outline-2' : 'opacity-60'
            }`}
          />
          {history.map((color) => (
            <input
              key={color}
              type="radio"
              name={name}
              aria-label={`Used color ${color}`}
              checked={value.toLowerCase() === color}
              onChange={() => onChange(color)}
              className={SWATCH}
              style={{ backgroundColor: color }}
            />
          ))}
        </div>
        {history.length > 0 && (
          <p className="text-xs text-base-content/40">
            Colors you used before are next to the picker.
          </p>
        )}
      </div>
    </fieldset>
  )
}
