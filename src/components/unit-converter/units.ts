export interface Unit {
  id: string
  /** Short form, shown beside the amount. */
  symbol: string
  name: string
  /** In the kind's base unit: `value * factor + offset`. */
  factor: number
  offset?: number
}

export interface UnitKind {
  id: string
  label: string
  units: Unit[]
  /** Unit ids shown first. */
  from: string
  to: string
  /** Amounts below zero make sense, so offer a minus button. */
  signed?: boolean
}

const unit = (
  id: string,
  name: string,
  factor: number,
  symbol = id,
  offset?: number,
): Unit => ({ id, symbol, name, factor, offset })

const US_GALLON = 3.785411784

export const CURRENCY = 'currency'

/** Currency has no units here: they come from `exchangeRatesQueryOptions`. */
export const UNIT_KINDS: UnitKind[] = [
  {
    id: 'length',
    label: 'Length',
    from: 'km',
    to: 'mi',
    units: [
      unit('mm', 'Millimeter', 0.001),
      unit('cm', 'Centimeter', 0.01),
      unit('m', 'Meter', 1),
      unit('km', 'Kilometer', 1000),
      unit('in', 'Inch', 0.0254),
      unit('ft', 'Foot', 0.3048),
      unit('yd', 'Yard', 0.9144),
      unit('mi', 'Mile', 1609.344),
    ],
  },
  {
    id: 'weight',
    label: 'Weight',
    from: 'kg',
    to: 'lb',
    units: [
      unit('mg', 'Milligram', 0.000001),
      unit('g', 'Gram', 0.001),
      unit('kg', 'Kilogram', 1),
      unit('t', 'Tonne', 1000),
      unit('oz', 'Ounce', 0.028349523125),
      unit('lb', 'Pound', 0.45359237),
    ],
  },
  {
    id: 'temperature',
    label: 'Temperature',
    from: 'c',
    to: 'f',
    signed: true,
    units: [
      unit('c', 'Celsius', 1, '°C', 0),
      unit('f', 'Fahrenheit', 5 / 9, '°F', (-32 * 5) / 9),
      unit('k', 'Kelvin', 1, 'K', -273.15),
    ],
  },
  {
    id: 'area',
    label: 'Area',
    from: 'm2',
    to: 'ft2',
    units: [
      unit('cm2', 'Square centimeter', 0.0001, 'cm²'),
      unit('m2', 'Square meter', 1, 'm²'),
      unit('km2', 'Square kilometer', 1_000_000, 'km²'),
      unit('ha', 'Hectare', 10_000),
      unit('ft2', 'Square foot', 0.09290304, 'ft²'),
      unit('acre', 'Acre', 4046.8564224),
    ],
  },
  {
    id: 'volume',
    label: 'Volume',
    from: 'l',
    to: 'gal',
    units: [
      unit('ml', 'Milliliter', 0.001),
      unit('l', 'Liter', 1, 'L'),
      unit('m3', 'Cubic meter', 1000, 'm³'),
      unit('tsp', 'US teaspoon', US_GALLON / 768),
      unit('tbsp', 'US tablespoon', US_GALLON / 256),
      unit('floz', 'US fluid ounce', US_GALLON / 128, 'fl oz'),
      unit('cup', 'US cup', US_GALLON / 16),
      unit('gal', 'US gallon', US_GALLON),
    ],
  },
  {
    id: 'speed',
    label: 'Speed',
    from: 'kmh',
    to: 'mph',
    units: [
      unit('ms', 'Meters per second', 1, 'm/s'),
      unit('kmh', 'Kilometers per hour', 1 / 3.6, 'km/h'),
      unit('mph', 'Miles per hour', 0.44704),
      unit('kn', 'Knot', 1852 / 3600),
    ],
  },
  {
    id: 'time',
    label: 'Time',
    from: 'h',
    to: 'min',
    units: [
      unit('s', 'Second', 1),
      unit('min', 'Minute', 60),
      unit('h', 'Hour', 3600),
      unit('day', 'Day', 86_400),
      unit('week', 'Week', 604_800),
      unit('year', 'Year (365 days)', 31_536_000),
    ],
  },
  {
    id: 'data',
    label: 'Data size',
    from: 'gb',
    to: 'mb',
    units: [
      unit('bit', 'Bit', 1 / 8),
      unit('byte', 'Byte', 1),
      unit('kb', 'Kilobyte', 1e3, 'KB'),
      unit('mb', 'Megabyte', 1e6, 'MB'),
      unit('gb', 'Gigabyte', 1e9, 'GB'),
      unit('tb', 'Terabyte', 1e12, 'TB'),
      unit('kib', 'Kibibyte', 1024, 'KiB'),
      unit('mib', 'Mebibyte', 1024 ** 2, 'MiB'),
      unit('gib', 'Gibibyte', 1024 ** 3, 'GiB'),
      unit('tib', 'Tebibyte', 1024 ** 4, 'TiB'),
    ],
  },
  { id: CURRENCY, label: 'Currency', from: 'USD', to: 'THB', units: [] },
]

export function convert(value: number, from: Unit, to: Unit): number {
  // Exact, so that a whole amount does not come back as 0.9999999.
  if (from.id === to.id) return value
  const base = value * from.factor + (from.offset ?? 0)
  const result = (base - (to.offset ?? 0)) / to.factor
  // Subtracting an offset can leave a tiny remainder where zero is meant.
  return to.offset === undefined ? result : Number(result.toFixed(10))
}
