import { CATEGORY_COLORS } from './types'

interface ChartLegendProps {
  categories: string[]
  hiddenKeys: Set<string>
  onToggle: (key: string) => void
}

export function ChartLegend({
  categories,
  hiddenKeys,
  onToggle,
}: ChartLegendProps) {
  return (
    <div className="flex flex-wrap justify-center gap-x-3 gap-y-1 pb-2">
      <LegendButton
        label="Total"
        color="var(--color-base-content)"
        isHidden={hiddenKeys.has('total')}
        onClick={() => onToggle('total')}
      />
      {categories.map((key) => (
        <LegendButton
          key={key}
          label={key}
          color={CATEGORY_COLORS[key] ?? CATEGORY_COLORS.Other}
          isHidden={hiddenKeys.has(key)}
          onClick={() => onToggle(key)}
        />
      ))}
    </div>
  )
}

function LegendButton({
  label,
  color,
  isHidden,
  onClick,
}: {
  label: string
  color: string
  isHidden: boolean
  onClick: () => void
}) {
  return (
    <button
      onClick={onClick}
      className="flex cursor-pointer items-center gap-1.5 text-xs transition-opacity"
      style={{ opacity: isHidden ? 0.4 : 1 }}
    >
      <span
        className="inline-block rounded-full"
        style={{ width: 8, height: 8, backgroundColor: color }}
      />
      <span
        className={
          isHidden
            ? 'line-through text-base-content/60'
            : 'text-base-content/70'
        }
      >
        {label}
      </span>
    </button>
  )
}
