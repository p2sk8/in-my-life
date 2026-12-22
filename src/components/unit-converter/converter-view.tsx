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
import { Card } from '#/components/shared/card'
import { Page } from '#/components/shared/page'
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
    <Page width="narrow">
      <h1 className="sr-only">{names['unit-converter']}</h1>

      <div
        role="group"
        aria-label="Kind of unit"
        className="-mx-4 flex [scrollbar-width:none] gap-2 overflow-x-auto px-4 md:mx-0 md:grid md:grid-cols-3 md:px-0"
      >
        {UNIT_KINDS.map(({ id, label }) => {
          const Icon = KIND_ICONS[id]
          return (
            <button
              key={id}
              type="button"
              aria-pressed={id === kind.id}
              onClick={(e) => {
                setKindId(id)
                // Shows more of the row when a chip at its edge is tapped.
                e.currentTarget.scrollIntoView({
                  inline: 'center',
                  block: 'nearest',
                  behavior: 'smooth',
                })
              }}
              className={`flex h-10 shrink-0 cursor-pointer items-center gap-2 rounded-full border px-4 text-sm font-medium transition-colors duration-200 md:h-12 md:justify-center md:rounded-xl ${
                id === kind.id
                  ? 'border-primary bg-primary text-primary-content'
                  : 'border-base-300 bg-base-100 text-base-content/80 hover:border-primary'
              }`}
            >
              <Icon
                className={`size-4 ${id === kind.id ? '' : 'text-primary'}`}
                aria-hidden="true"
              />
              {label}
            </button>
          )
        })}
      </div>

      <Card as="section" className="space-y-3">
        <div>
          <AmountRow label="From" {...row('from')} />
          <button
            type="button"
            onClick={() => setPair({ from: pair.to, to: pair.from })}
            disabled={units.length === 0}
            className="btn btn-circle btn-primary relative z-1 mx-auto -my-3 flex size-10 border-4 border-base-100 shadow-none transition-all duration-200 active:scale-90"
            aria-label="Swap units"
          >
            <ArrowUpDown className="size-4" aria-hidden="true" />
          </button>
          <AmountRow label="To" {...row('to')} />
        </div>

        {selected.from && selected.to && (
          <p className="rounded-xl tint-primary/10 px-3 py-2.5 text-center text-sm font-medium tabular-nums">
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
      </Card>
    </Page>
  )
}

function RatesNote({ dates }: { dates: (string | undefined)[] }) {
  // The older of the two, so as not to claim a rate is newer than it is.
  const date = dates
    .filter((d) => d !== undefined)
    .sort()
    .at(0)
  return (
    <p className="text-xs text-base-content/65">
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
