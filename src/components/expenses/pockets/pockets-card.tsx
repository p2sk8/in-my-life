import { Link } from '@tanstack/react-router'
import { ChevronRight, Wallet } from 'lucide-react'

import { PocketRow } from './pocket-row'
import { byUse, moneyIn } from './types'
import type { Pocket } from './types'
import type { Expense } from '../types'
import { CARD } from '#/components/shared/card'
import { SectionTitle } from '#/components/shared/section-title'

/** How many pockets the tracker shows; the rest are behind "See all". */
const SHOWN = 3

export function PocketsCard({
  pockets,
  spent,
  expenses,
}: {
  pockets: Pocket[]
  /** Of every month, for the money in each pocket. */
  expenses: Expense[]
  spent: Map<number, number>
}) {
  if (pockets.length === 0) {
    return (
      <Link
        to="/expenses-tracker/pockets"
        className={`${CARD} flex min-h-11 items-center gap-2 px-4 text-sm font-medium transition-colors duration-200 hover:bg-base-200`}
      >
        <Wallet className="size-4 text-primary" aria-hidden="true" />
        Pockets
        <ChevronRight
          className="ml-auto size-4 text-base-content/60"
          aria-hidden="true"
        />
      </Link>
    )
  }

  return (
    <section className={CARD}>
      <div className="flex items-center justify-between px-4 pt-3">
        <SectionTitle>Pockets</SectionTitle>
        <Link
          to="/expenses-tracker/pockets"
          className="btn btn-ghost btn-sm h-10 gap-1 rounded-xl px-2 text-primary"
        >
          See all
          <ChevronRight className="size-4" aria-hidden="true" />
        </Link>
      </div>
      <ul className="px-1 pb-1">
        {byUse(pockets, spent)
          .slice(0, SHOWN)
          .map((pocket) => (
            <li key={pocket.id} className="flex items-center gap-3 p-3">
              <PocketRow
                pocket={pocket}
                spent={spent.get(pocket.id) ?? 0}
                money={moneyIn(pocket, expenses)}
              />
            </li>
          ))}
      </ul>
    </section>
  )
}
