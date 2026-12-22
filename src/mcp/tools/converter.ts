import { z } from 'zod'

import { UNIT_KINDS, convert } from '#/components/unit-converter/units'
import type { Unit } from '#/components/unit-converter/units'
import { CURRENCIES, fetchExchangeRates } from '#/queries/exchange-rates'
import { READS, ToolError, answer } from '../tool'
import type { ToolContext } from '../tool'

const CODES = Object.keys(CURRENCIES)
const UNITS = UNIT_KINDS.filter(({ units }) => units.length > 0)
  .map(({ label, units }) => `${label}: ${units.map((u) => u.id).join(', ')}`)
  .join('. ')

const find = (units: Unit[], id: string) => units.find((u) => u.id === id)

export function addConverterTools({ server }: ToolContext) {
  server.registerTool(
    'convert_units',
    {
      title: 'Convert units and currencies',
      description: `Converts between two units of the same kind. ${UNITS}. Currency, at the day’s rate: ${CODES.join(', ')}.`,
      annotations: READS,
      inputSchema: z.object({
        amount: z.number(),
        from: z.string().max(20),
        to: z.string().max(20),
      }),
    },
    ({ amount, from, to }) =>
      answer(async () => {
        for (const { units } of UNIT_KINDS) {
          const [a, b] = [find(units, from), find(units, to)]
          if (a && b) return { amount, from, to, result: convert(amount, a, b) }
        }
        const [source, target] = [from.toUpperCase(), to.toUpperCase()]
        if (!CODES.includes(source) || !CODES.includes(target)) {
          throw new ToolError(
            `Cannot convert ${from} to ${to}. Use two units of one kind. ${UNITS}. Currency: ${CODES.join(', ')}.`,
          )
        }
        const { units, dates } = await fetchExchangeRates().catch(() => {
          throw new ToolError('Exchange rates are not available right now.')
        })
        const [a, b] = [find(units, source), find(units, target)]
        if (!a || !b) {
          throw new ToolError(`There is no rate for ${source} to ${target}.`)
        }
        return {
          amount,
          from: source,
          to: target,
          result: Math.round(convert(amount, a, b) * 100) / 100,
          rate_date: dates[target] ?? dates[source] ?? null,
        }
      }),
  )
}
