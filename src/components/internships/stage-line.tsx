import { STAGES } from './types'
import type { Application, Stage } from './types'

/** The stages as stops on a line, with how many are at each; tap to filter. */
export function StageLine({
  applications,
  selected,
  onSelect,
}: {
  applications: Application[]
  selected: Stage | null
  onSelect: (stage: Stage | null) => void
}) {
  return (
    <div role="group" aria-label="Filter by stage" className="grid grid-cols-5">
      {STAGES.map(({ value, label }, index) => {
        const isOn = value === selected
        return (
          <button
            key={value}
            type="button"
            aria-pressed={isOn}
            onClick={() => onSelect(isOn ? null : value)}
            className={`relative flex cursor-pointer flex-col items-center gap-1.5 rounded-xl px-0.5 text-xs leading-tight ${isOn ? 'font-bold' : 'font-medium'}`}
          >
            {index > 0 && (
              <span
                aria-hidden="true"
                className="absolute top-5 right-[calc(50%+22px)] w-[calc(100%-44px)] border-t-4 border-primary"
              />
            )}
            <span
              className={`flex size-11 items-center justify-center rounded-full border-4 border-primary text-base font-bold tabular-nums ${isOn ? 'bg-primary text-primary-content' : ''}`}
            >
              {applications.filter(({ stage }) => stage === value).length}
            </span>{' '}
            <span>{label}</span>
          </button>
        )
      })}
    </div>
  )
}
