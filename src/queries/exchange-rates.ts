import { queryOptions } from '@tanstack/react-query'

import type { Unit } from '#/components/unit-converter/units'

export const CURRENCIES: Record<string, string> = {
  THB: 'Thai baht',
  USD: 'US dollar',
  EUR: 'Euro',
  GBP: 'British pound',
  JPY: 'Japanese yen',
  CNY: 'Chinese yuan',
  KRW: 'South Korean won',
  SGD: 'Singapore dollar',
  MYR: 'Malaysian ringgit',
  HKD: 'Hong Kong dollar',
  TWD: 'New Taiwan dollar',
  AUD: 'Australian dollar',
  INR: 'Indian rupee',
  VND: 'Vietnamese dong',
  LAK: 'Lao kip',
}

const BASE = 'USD'
const SIX_HOURS = 1000 * 60 * 60 * 6

export interface ExchangeRates {
  units: Unit[]
  /** The day each rate is from, `YYYY-MM-DD`. The base has none. */
  dates: Partial<Record<string, string>>
}

/** Checks each row, as the service is not ours. */
export function toExchangeRates(rows: unknown): ExchangeRates {
  const factors = new Map([[BASE, 1]])
  const dates: ExchangeRates['dates'] = {}
  for (const row of Array.isArray(rows) ? rows : []) {
    const { date, base, quote, rate } = (row ?? {}) as Record<string, unknown>
    if (
      base !== BASE ||
      typeof quote !== 'string' ||
      quote === BASE ||
      typeof date !== 'string' ||
      typeof rate !== 'number' ||
      !(rate > 0)
    ) {
      continue
    }
    factors.set(quote, 1 / rate)
    dates[quote] = date
  }
  const units = Object.entries(CURRENCIES).flatMap(([id, name]) => {
    const factor = factors.get(id)
    return factor === undefined ? [] : [{ id, symbol: id, name, factor }]
  })
  if (units.length < 2) throw new Error('No exchange rates in the response')
  return { units, dates }
}

/** Daily rates from https://frankfurter.dev: free, no key. */
export async function fetchExchangeRates(): Promise<ExchangeRates> {
  const quotes = Object.keys(CURRENCIES).filter((code) => code !== BASE)
  const response = await fetch(
    `https://api.frankfurter.dev/v2/rates?base=${BASE}&quotes=${quotes.join(',')}`,
    { signal: AbortSignal.timeout(10_000) },
  )
  if (!response.ok) throw new Error(`Exchange rates: ${response.status}`)
  return toExchangeRates(await response.json())
}

export const exchangeRatesQueryOptions = queryOptions({
  queryKey: ['exchange-rates'],
  queryFn: fetchExchangeRates,
  staleTime: SIX_HOURS,
  gcTime: SIX_HOURS,
  retry: 1,
  // Fail when offline, instead of waiting without a word.
  networkMode: 'always',
})
