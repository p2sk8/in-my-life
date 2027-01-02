import { formatAmount } from '../types'
import { formatMoney, pocketStatus } from './types'
import type { Pocket } from './types'
import { TagIcon } from '#/components/tags/tag-icon'

export function PocketTile({
  pocket,
}: {
  pocket: Pick<Pocket, 'icon' | 'logo_url'>
}) {
  return (
    <span className="flex size-10 shrink-0 items-center justify-center overflow-hidden rounded-xl tint-primary/10 text-primary">
      <TagIcon
        tag={pocket}
        className={pocket.logo_url ? 'size-full p-1.5' : 'size-5'}
      />
    </span>
  )
}

/** What is inside one row: the pocket, its money and how much is used. */
export function PocketRow({
  pocket,
  spent,
  money,
}: {
  pocket: Pocket
  /** In the month being shown. */
  spent: number
  /** In the pocket now, or null where that was never set. */
  money: number | null
}) {
  const { isOver, used, label } = pocketStatus(pocket, spent)
  const status = (
    <span
      className={`shrink-0 tabular-nums ${isOver ? 'font-semibold text-danger' : 'text-base-content/70'}`}
    >
      {label}
    </span>
  )
  return (
    <>
      <PocketTile pocket={pocket} />
      <span className="min-w-0 flex-1 space-y-1">
        <span className="flex items-center justify-between gap-2 text-sm">
          <span className="truncate font-medium">{pocket.name}</span>
          {money === null ? (
            status
          ) : (
            <span
              className={`shrink-0 font-semibold tabular-nums ${money < 0 ? 'text-danger' : ''}`}
            >
              <span className="sr-only">Money in it: </span>
              {formatMoney(money)}
            </span>
          )}
        </span>
        {used !== null && (
          <span className="block h-2 w-full overflow-hidden rounded-full bg-base-300">
            <span
              className={`block h-full rounded-full ${isOver ? 'bg-danger' : 'bg-primary'}`}
              style={{ width: `${Math.min(used, 1) * 100}%` }}
            />
          </span>
        )}
        <span className="flex justify-between gap-2 text-xs text-base-content/70 tabular-nums">
          <span>
            {pocket.monthly_limit === null
              ? `${formatAmount(spent)} spent`
              : `${formatAmount(spent)} of ${formatAmount(Number(pocket.monthly_limit))}`}
          </span>
          {money !== null && status}
        </span>
      </span>
    </>
  )
}
