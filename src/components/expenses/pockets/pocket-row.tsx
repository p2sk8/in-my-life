import { formatAmount } from '../types'
import { pocketStatus } from './types'
import type { Pocket } from './types'
import { getTagIcon } from '#/components/tags/icons'

export function PocketTile({ icon }: { icon: string }) {
  const Icon = getTagIcon(icon)
  return (
    <span className="flex size-10 shrink-0 items-center justify-center rounded-xl tint-primary/10 text-primary">
      <Icon className="size-5" aria-hidden="true" />
    </span>
  )
}

/** What is inside one row: the pocket, what is left and how much is used. */
export function PocketRow({
  pocket,
  spent,
}: {
  pocket: Pocket
  spent: number
}) {
  const { isOver, used, label } = pocketStatus(pocket, spent)
  return (
    <>
      <PocketTile icon={pocket.icon} />
      <span className="min-w-0 flex-1 space-y-1">
        <span className="flex items-center justify-between gap-2 text-sm">
          <span className="truncate font-medium">{pocket.name}</span>
          <span
            className={`shrink-0 tabular-nums ${isOver ? 'font-semibold text-danger' : 'text-base-content/70'}`}
          >
            {label}
          </span>
        </span>
        {used !== null && (
          <span className="block h-2 w-full overflow-hidden rounded-full bg-base-300">
            <span
              className={`block h-full rounded-full ${isOver ? 'bg-danger' : 'bg-primary'}`}
              style={{ width: `${Math.min(used, 1) * 100}%` }}
            />
          </span>
        )}
        <span className="block text-xs text-base-content/70 tabular-nums">
          {pocket.monthly_limit === null
            ? `${formatAmount(spent)} spent`
            : `${formatAmount(spent)} of ${formatAmount(Number(pocket.monthly_limit))}`}
        </span>
      </span>
    </>
  )
}
