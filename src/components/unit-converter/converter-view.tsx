import { useQuery } from '@tanstack/react-query'
import {
  ArrowUpDown,
  Banknote,
  Clock,
  FlaskConical,
  Gauge,
  HardDrive,
  Ruler,
  Square,
  Thermometer,
  Weight,
} from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { useState } from 'react'

import { useAppNames } from '#/components/app-names/app-names-provider'
import { ErrorAlert } from '#/components/error-alert'
import { parseLocalDate } from '#/components/expenses/types'
import { exchangeRatesQueryOptions } from '#/queries/exchange-rates'
import { AmountRow } from './amount-row'
import { formatMoney, formatResult, parseAmount } from './format'
import { CURRENCY, UNIT_KINDS, convert } from './units'

const KIND_ICONS: Record<string, LucideIcon> = {
  length: Ruler,
  weight: Weight,
  temperature: Thermometer,
  area: Square,
  volume: FlaskConical,
  speed: Gauge,
  time: Clock,
  data: HardDrive,
  [CURRENCY]: Banknote,
}

type Side = 'from' | 'to'
type Pair = Record<Side, string>

const other = (side: Side): Side => (side === 'from' ? 'to' : 'from')

export function ConverterView() {
  const { names } = useAppNames()
  const [kindId, setKindId] = useState(UNIT_KINDS[0].id)
  // The units last used for each kind.
  const [pairs, setPairs] = useState<Partial<Record<string, Pair>>>({})
  // Only what was typed is kept; the other side is worked out from it.
  const [typed, setTyped] = useState<{ side: Side; text: string }>({
    side: 'from',
    text: '1',
  })

  const kind = UNIT_KINDS.find(({ id }) => id === kindId) ?? UNIT_KINDS[0]
  const isCurrency = kind.id === CURRENCY
  const rates = useQuery({ ...exchangeRatesQueryOptions, enabled: isCurrency })
  const units = isCurrency ? (rates.data?.units ?? []) : kind.units

  const pair = pairs[kind.id] ?? { from: kind.from, to: kind.to }
  const find = (id: string) => units.find((u) => u.id === id) ?? units.at(0)
  const selected = { from: find(pair.from), to: find(pair.to) }

  const setPair = (next: Pair) => setPairs({ ...pairs, [kind.id]: next })

  function pickUnit(side: Side, id: string) {
    // Picking the unit of the other side swaps the two.
    const opposite = pair[other(side)] === id ? pair[side] : pair[other(side)]
    setPair(
      side === 'from' ? { from: id, to: opposite } : { from: opposite, to: id },
    )
  }

  function textOf(side: Side) {
    if (side === typed.side) return typed.text
    const source = selected[typed.side]
    const target = selected[side]
    const amount = parseAmount(typed.text)
    if (!source || !target || amount === null) return ''
    const result = convert(amount, source, target)
    return isCurrency ? formatMoney(result) : formatResult(result)
  }

  const row = (side: Side) => ({
    text: textOf(side),
    onTextChange: (text: string) => setTyped({ side, text }),
    units,
    unit: selected[side],
    onUnitChange: (id: string) => pickUnit(side, id),
    pickerTitle: isCurrency ? 'Select currency' : 'Select unit',
    signed: kind.signed,
  })

  return (
    <div className="mx-auto max-w-lg space-y-4 px-4 py-6 md:py-8">
      <h1 className="sr-only">{names['unit-converter']}</h1>

      <div
        role="group"
        aria-label="Kind of unit"
        className="grid grid-cols-3 gap-1 rounded-2xl border border-base-200 bg-base-100 p-2 shadow-xs md:p-3"
      >
        {UNIT_KINDS.map(({ id, label }) => {
          const Icon = KIND_ICONS[id]
          return (
            <button
              key={id}
              type="button"
              aria-pressed={id === kind.id}
              onClick={() => setKindId(id)}
              className={`flex cursor-pointer flex-col items-center gap-1 rounded-xl py-2 text-xs font-medium transition-all duration-200 active:scale-95 md:py-3 md:text-sm ${
                id === kind.id
                  ? 'tint-primary/15 text-base-content'
                  : 'text-base-content/70 hover:bg-base-200'
              }`}
            >
              <Icon
                className={`size-5 ${id === kind.id ? 'text-primary' : ''}`}
                aria-hidden="true"
              />
              {label}
            </button>
          )
        })}
      </div>

      <section className="space-y-3 rounded-2xl border border-base-200 bg-base-100 p-4 shadow-xs md:p-5">
        <AmountRow label="From" {...row('from')} />
        <div className="flex items-center gap-3">
          <span className="h-px flex-1 bg-base-200" />
          <button
            type="button"
            onClick={() => setPair({ from: pair.to, to: pair.from })}
            disabled={units.length === 0}
            className="btn btn-circle btn-sm border-0 tint-primary/10 text-primary transition-all duration-200 hover:tint-primary/20 active:scale-90"
            aria-label="Swap units"
          >
            <ArrowUpDown className="size-4" aria-hidden="true" />
          </button>
          <span className="h-px flex-1 bg-base-200" />
        </div>
        <AmountRow label="To" {...row('to')} />

        {selected.from && selected.to && (
          <p className="pt-1 text-center text-sm font-medium text-base-content/70">
            1 {selected.from.symbol} ={' '}
            {formatResult(convert(1, selected.from, selected.to))}{' '}
            {selected.to.symbol}
          </p>
        )}
        {isCurrency && !rates.data && rates.isFetching && (
          <p role="status" className="text-sm text-base-content/70">
            Loading exchange rates…
          </p>
        )}
        {isCurrency && !rates.data && rates.isError && !rates.isFetching && (
          <ErrorAlert
            message="Could not load the exchange rates."
            onRetry={() => void rates.refetch()}
          />
        )}
        {isCurrency && rates.data && (
          <RatesNote
            dates={[selected.from, selected.to].map(
              (unit) => unit && rates.data.dates[unit.id],
            )}
          />
        )}
      </section>
    </div>
  )
}

function RatesNote({ dates }: { dates: (string | undefined)[] }) {
  // The older of the two, so as not to claim a rate is newer than it is.
  const date = dates
    .filter((d) => d !== undefined)
    .sort()
    .at(0)
  return (
    <p className="border-t border-base-200 pt-3 text-xs text-base-content/60">
      {date &&
        `Rates from ${parseLocalDate(date).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })} · `}
      <a
        href="https://frankfurter.dev"
        target="_blank"
        rel="noreferrer"
        className="link"
      >
        Frankfurter
      </a>
      . Banks and exchange shops add their own fee.
    </p>
  )
}
