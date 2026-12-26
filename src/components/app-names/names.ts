import type { AppId } from '#/components/app-colors/palette'

export type NameLanguage = 'en' | 'th'

/** `brand` is the whole site; the others are the apps on the home page. */
export type AppNames = Record<AppId | 'brand', string>

const ENGLISH: AppNames = {
  brand: 'In My Life',
  'expenses-tracker': 'Expenses Tracker',
  'vocabulary-builder': 'Vocabulary Builder',
  calendar: 'Calendar',
  todos: 'Todos',
  'internship-tracker': 'Internship Tracker',
  'unit-converter': 'Unit Converter',
}

/** Write the Thai names here. An empty one shows the English name. */
const THAI: AppNames = {
  brand: '',
  'expenses-tracker': 'ชอบก็จัด จะประหยัดทำไม',
  'vocabulary-builder': 'ท่องศัพท์',
  calendar: 'วันเหงาๆ',
  todos: 'ดินพอกหางหมู',
  'internship-tracker': '',
  'unit-converter': 'แปลงหน่วย',
}

export function getAppNames(language: NameLanguage): AppNames {
  if (language === 'en') return ENGLISH
  const thai = Object.entries(THAI).filter(([, name]) => name.trim() !== '')
  return { ...ENGLISH, ...Object.fromEntries(thai) }
}
