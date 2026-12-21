import { screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

import {
  flipSign,
  formatMoney,
  formatResult,
  parseAmount,
} from '../unit-converter/format'
import { UNIT_KINDS, convert } from '../unit-converter/units'
import { ConverterView } from '../unit-converter/converter-view'
import { toExchangeRates } from '#/queries/exchange-rates'
import { renderPage, stubBrowserApis } from './pages/render-page'

vi.mock('@tanstack/react-start/server', () => ({ getCookie: () => undefined }))

function convertIn(kindId: string, value: number, from: string, to: string) {
  const units = UNIT_KINDS.find((k) => k.id === kindId)?.units ?? []
  const find = (id: string) => {
    const unit = units.find((u) => u.id === id)
    if (!unit) throw new Error(`No unit ${id}`)
    return unit
  }
  return convert(value, find(from), find(to))
}

describe('convert', () => {
  it.each([
    ['length', 1, 'mi', 'km', 1.609344],
    ['length', 1, 'ft', 'in', 12],
    ['length', 1, 'yd', 'ft', 3],
    ['weight', 1, 'lb', 'g', 453.59237],
    ['weight', 1, 'lb', 'oz', 16],
    ['weight', 1, 't', 'kg', 1000],
    ['temperature', 100, 'c', 'f', 212],
    ['temperature', -40, 'c', 'f', -40],
    ['temperature', 32, 'f', 'c', 0],
    ['temperature', 0, 'k', 'c', -273.15],
    ['temperature', 0, 'k', 'f', -459.67],
    ['area', 1, 'acre', 'ft2', 43560],
    ['area', 1, 'km2', 'ha', 100],
    ['volume', 1, 'gal', 'l', 3.785411784],
    ['volume', 1, 'gal', 'cup', 16],
    ['volume', 1, 'cup', 'floz', 8],
    ['volume', 1, 'cup', 'tbsp', 16],
    ['volume', 1, 'tbsp', 'tsp', 3],
    ['speed', 1, 'mph', 'kmh', 1.609344],
    ['speed', 1, 'kn', 'kmh', 1.852],
    ['speed', 10, 'ms', 'kmh', 36],
    ['time', 1, 'year', 'day', 365],
    ['time', 1, 'week', 'h', 168],
    ['data', 1, 'gib', 'gb', 1.073741824],
    ['data', 1, 'gb', 'mb', 1000],
    ['data', 1, 'kib', 'bit', 8192],
  ])('%s: %d %s to %s', (kind, value, from, to, expected) => {
    expect(convertIn(kind, value, from, to)).toBeCloseTo(expected, 8)
  })

  it('comes back to the same amount for every pair', () => {
    for (const { units } of UNIT_KINDS) {
      for (const a of units) {
        for (const b of units) {
          const there = convert(12.5, a, b)
          // Temperatures are rounded, so allow for that.
          expect(convert(there, b, a)).toBeCloseTo(12.5, 8)
        }
      }
    }
  })

  it('starts each kind on two of its own units', () => {
    for (const { id, units, from, to } of UNIT_KINDS) {
      if (id === 'currency') continue
      const ids = units.map((u) => u.id)
      expect(ids).toEqual(expect.arrayContaining([from, to]))
      expect(new Set(ids).size).toBe(ids.length)
    }
  })
})

describe('amount text', () => {
  it.each([
    ['5', 5],
    [' 1.50 ', 1.5],
    ['.5', 0.5],
    ['5.', 5],
    ['-40', -40],
    ['1,234.5', 1234.5],
    ['1,234,567', 1234567],
    ['1,5', 1.5],
    ['1e-9', 1e-9],
    ['', null],
    ['-', null],
    ['.', null],
    ['abc', null],
    ['1.2.3', null],
    ['1e999', null],
  ])('parses %j', (text, expected) => {
    expect(parseAmount(text)).toBe(expected)
  })

  it.each([
    [0, '0'],
    [-0, '0'],
    [3.1068559611866697, '3.106856'],
    [0.1 + 0.2, '0.3'],
    [123456789, '123456789'],
    [5000, '5000'],
    [0.000001, '0.000001'],
    [1e-9, '1e-9'],
    [1.5e15, '1.5e+15'],
    [-40, '-40'],
  ])('formats %d', (value, expected) => {
    expect(formatResult(value)).toBe(expected)
    // The result can be edited, so it must read back.
    expect(parseAmount(formatResult(value))).not.toBeNull()
  })

  it('shows money with two decimals, and more below one', () => {
    expect(formatMoney(34.176)).toBe('34.18')
    expect(formatMoney(100)).toBe('100.00')
    expect(formatMoney(0.0292603)).toBe('0.02926')
  })

  it('flips the sign', () => {
    expect(flipSign('40')).toBe('-40')
    expect(flipSign('-40')).toBe('40')
  })
})

const row = (quote: string, rate: unknown, date = '2026-12-21') => ({
  date,
  base: 'USD',
  quote,
  rate,
})

describe('toExchangeRates', () => {
  it('skips damaged rows and currencies not offered', () => {
    const { units } = toExchangeRates([
      row('THB', 34),
      row('EUR', 'x'),
      row('JPY', 0),
      row('BTC', 0.00001),
      null,
    ])
    expect(units.map((u) => u.id)).toEqual(['THB', 'USD'])
  })

  it('fails when there is nothing to use', () => {
    expect(() => toExchangeRates({ message: 'down' })).toThrow()
  })
})

describe('ConverterView', () => {
  beforeEach(stubBrowserApis)
  afterEach(() => vi.unstubAllGlobals())

  const from = () => screen.getByRole('textbox', { name: 'From' })
  const to = () => screen.getByRole('textbox', { name: 'To' })

  const unitButton = (side: 'From' | 'To') =>
    screen.getByRole('button', { name: new RegExp(`^${side} unit`) })

  async function pickUnit(side: 'From' | 'To', name: string) {
    const user = userEvent.setup()
    await user.click(unitButton(side))
    const dialog = screen.getByRole('dialog')
    await user.click(
      within(dialog).getByRole('button', { name: new RegExp(name) }),
    )
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
  }

  async function type(box: HTMLElement, text: string) {
    const user = userEvent.setup()
    await user.clear(box)
    await user.type(box, text)
  }

  it('converts whichever box is typed in', async () => {
    renderPage(ConverterView)
    await type(from(), '5')
    expect(to()).toHaveValue('3.106856')

    await type(to(), '1')
    expect(from()).toHaveValue('1.609344')

    await userEvent.setup().clear(to())
    expect(from()).toHaveValue('')
  })

  it('swaps the units, also when the other unit is picked', async () => {
    const user = userEvent.setup()
    renderPage(ConverterView)
    await user.click(screen.getByRole('button', { name: 'Swap units' }))
    expect(unitButton('From')).toHaveTextContent(/^mi$/)
    expect(to()).toHaveValue('1.609344')

    await pickUnit('From', 'Kilometer')
    expect(unitButton('To')).toHaveTextContent(/^mi$/)
  })

  it('remembers the units of each kind', async () => {
    const user = userEvent.setup()
    renderPage(ConverterView)
    await pickUnit('To', 'Foot')
    await user.click(screen.getByRole('button', { name: 'Temperature' }))
    await type(from(), '40')
    await user.click(
      screen.getByRole('button', { name: 'Change sign of From' }),
    )
    expect(to()).toHaveValue('-40')

    await user.click(screen.getByRole('button', { name: 'Length' }))
    expect(unitButton('To')).toHaveTextContent(/^ft$/)
  })

  it('loads rates only for currency', async () => {
    const fetchRates = vi.fn(() =>
      Promise.resolve(
        Response.json([row('THB', 34.176), row('EUR', 0.93, '2026-12-18')]),
      ),
    )
    vi.stubGlobal('fetch', fetchRates)
    renderPage(ConverterView)
    expect(fetchRates).not.toHaveBeenCalled()

    await userEvent
      .setup()
      .click(screen.getByRole('button', { name: 'Currency' }))
    expect(await screen.findByText(/21 Dec 2026/)).toBeInTheDocument()
    await type(from(), '100')
    expect(to()).toHaveValue('3417.60')
    expect(screen.getByText('1 USD = 34.176 THB')).toBeInTheDocument()

    await pickUnit('From', 'Euro')
    expect(screen.getByText(/18 Dec 2026/)).toBeInTheDocument()
    expect(fetchRates).toHaveBeenCalledTimes(1)
  })

  it('says when the rates fail and tries again', async () => {
    const user = userEvent.setup()
    const fetchRates = vi.fn(() => Promise.reject(new Error('offline')))
    vi.stubGlobal('fetch', fetchRates)
    renderPage(ConverterView)
    await user.click(screen.getByRole('button', { name: 'Currency' }))
    expect(await screen.findByRole('alert')).toHaveTextContent(
      'Could not load the exchange rates.',
    )
    expect(from()).toBeDisabled()

    vi.stubGlobal('fetch', () =>
      Promise.resolve(Response.json([row('THB', 34)])),
    )
    await user.click(screen.getByRole('button', { name: 'Try again' }))
    expect(await screen.findByText('1 USD = 34 THB')).toBeInTheDocument()
    expect(from()).toBeEnabled()
  })
})
