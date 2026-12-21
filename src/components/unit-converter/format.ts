const NUMBER = /^[+-]?(\d+\.?\d*|\.\d+)(e[+-]?\d+)?$/i
const THOUSANDS = /^[+-]?\d{1,3}(,\d{3})+(\.\d*)?$/

/** Null while the text is not a number yet, such as "" or "-". */
export function parseAmount(text: string): number | null {
  const trimmed = text.trim()
  // Some phone keypads only offer a comma for decimals.
  const plain = THOUSANDS.test(trimmed)
    ? trimmed.replaceAll(',', '')
    : trimmed.replace(',', '.')
  if (!NUMBER.test(plain)) return null
  const value = Number(plain)
  return Number.isFinite(value) ? value : null
}

const DIGITS = 7

/** Without thousands commas, as the result can be edited. */
export function formatResult(value: number): string {
  if (value === 0) return '0'
  const size = Math.abs(value)
  if (size >= 1e12 || size < 1e-6) {
    return String(Number(value.toPrecision(DIGITS)).toExponential())
  }
  // Never round away whole digits.
  const wholeDigits = Math.floor(Math.log10(size)) + 1
  return value.toLocaleString('en-US', {
    useGrouping: false,
    maximumSignificantDigits: Math.max(DIGITS, wholeDigits),
  })
}

export function formatMoney(value: number): string {
  const size = Math.abs(value)
  if (size >= 1e12) return formatResult(value)
  return size === 0 || size >= 1
    ? value.toFixed(2)
    : formatResult(Number(value.toPrecision(4)))
}

/** For the minus button: phone number keypads may not have the key. */
export const flipSign = (text: string) =>
  text.startsWith('-') ? text.slice(1) : `-${text}`
