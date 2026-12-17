/**
 * Thai public holidays, checked on 2026-12-16.
 *
 * - Banks: Bank of Thailand notifications 31/2568 (2026) and 37/2569 (2027)
 *   https://www.bot.or.th/en/financial-institutions-holiday.html
 * - Government 2026: https://www.thairath.co.th/news/society/2932706 and
 *   https://calendar.kapook.com/2569/holiday
 * - Government 2027: not announced yet, see `YEAR_NOTES`.
 *
 * To add a year, append its holidays; the year then counts as covered.
 */

/** Who gets the day off. */
export type HolidayScope = 'all' | 'government' | 'banks' | 'bangkok'

export interface Holiday {
  /** `YYYY-MM-DD` */
  date: string
  name: string
  thaiName: string
  scope: HolidayScope
}

export const SCOPE_LABELS: Record<HolidayScope, string | null> = {
  all: null,
  government: 'Government only',
  banks: 'Banks & private, not government',
  bangkok: 'Bangkok only',
}

export const YEAR_NOTES: Record<number, string> = {
  2027: 'Bank holidays for 2027 are official, but the government list is not announced yet. The Royal Ploughing Ceremony is missing, and government offices may also get 20 July in place of Asalha Bucha.',
}

function holiday(
  date: string,
  name: string,
  thaiName: string,
  scope: HolidayScope = 'all',
): Holiday {
  return { date, name, thaiName, scope }
}

/** A day off given because the holiday itself falls on a weekend. */
function substitute(
  date: string,
  name: string,
  thaiName: string,
  scope?: HolidayScope,
): Holiday {
  return holiday(date, `Substitute for ${name}`, `วันหยุดชดเชย${thaiName}`, scope)
}

const NEW_YEAR = ['New Year’s Day', 'วันขึ้นปีใหม่'] as const
const MAKHA = ['Makha Bucha Day', 'วันมาฆบูชา'] as const
const CHAKRI = ['Chakri Memorial Day', 'วันจักรี'] as const
const SONGKRAN = ['Songkran Festival', 'วันสงกรานต์'] as const
const LABOUR = ['National Labour Day', 'วันแรงงานแห่งชาติ'] as const
const CORONATION = ['Coronation Day', 'วันฉัตรมงคล'] as const
const PLOUGHING = ['Royal Ploughing Ceremony', 'วันพืชมงคล'] as const
const VISAKHA = ['Visakha Bucha Day', 'วันวิสาขบูชา'] as const
const QUEEN = [
  'Queen Suthida’s Birthday',
  'วันเฉลิมพระชนมพรรษาสมเด็จพระราชินี',
] as const
const KING = [
  'King Vajiralongkorn’s Birthday',
  'วันเฉลิมพระชนมพรรษาพระบาทสมเด็จพระเจ้าอยู่หัว',
] as const
const ASALHA = ['Asalha Bucha Day', 'วันอาสาฬหบูชา'] as const
const LENT = ['Buddhist Lent Day', 'วันเข้าพรรษา'] as const
const MOTHER = ['Queen Mother’s Birthday & Mother’s Day', 'วันแม่แห่งชาติ'] as const
const RAMA_IX_MEMORIAL = [
  'King Rama IX Memorial Day',
  'วันนวมินทรมหาราช',
] as const
const CHULALONGKORN = ['Chulalongkorn Day', 'วันปิยมหาราช'] as const
const FATHER = [
  'King Rama IX’s Birthday, National Day & Father’s Day',
  'วันพ่อแห่งชาติ',
] as const
const CONSTITUTION = ['Constitution Day', 'วันรัฐธรรมนูญ'] as const
const NEW_YEAR_EVE = ['New Year’s Eve', 'วันสิ้นปี'] as const

export const HOLIDAYS: Holiday[] = [
  holiday('2026-01-01', ...NEW_YEAR),
  holiday('2026-01-02', 'Special holiday', 'วันหยุดพิเศษ'),
  holiday('2026-03-03', ...MAKHA),
  holiday('2026-04-06', ...CHAKRI),
  holiday('2026-04-13', ...SONGKRAN),
  holiday('2026-04-14', ...SONGKRAN),
  holiday('2026-04-15', ...SONGKRAN),
  holiday('2026-05-01', ...LABOUR, 'banks'),
  holiday('2026-05-04', ...CORONATION),
  holiday('2026-05-13', ...PLOUGHING, 'government'),
  holiday('2026-05-31', ...VISAKHA),
  substitute('2026-06-01', ...VISAKHA),
  holiday('2026-06-03', ...QUEEN),
  holiday('2026-07-28', ...KING),
  holiday('2026-07-29', ...ASALHA),
  holiday('2026-07-30', ...LENT, 'government'),
  holiday('2026-08-12', ...MOTHER),
  holiday('2026-10-13', ...RAMA_IX_MEMORIAL),
  holiday(
    '2026-10-16',
    'Special holiday (World Bank–IMF meetings)',
    'วันหยุดพิเศษ',
    'bangkok',
  ),
  holiday('2026-10-23', ...CHULALONGKORN),
  holiday('2026-12-05', ...FATHER),
  substitute('2026-12-07', ...FATHER),
  holiday('2026-12-10', ...CONSTITUTION),
  holiday(
    '2026-12-16',
    'Royal Cremation Ceremony of Queen Sirikit',
    'วันพระราชพิธีถวายพระเพลิงพระบรมศพ พระบรมราชชนนีพันปีหลวง',
  ),
  holiday('2026-12-31', ...NEW_YEAR_EVE),

  holiday('2027-01-01', ...NEW_YEAR),
  holiday('2027-02-21', ...MAKHA),
  substitute('2027-02-22', ...MAKHA),
  holiday('2027-04-06', ...CHAKRI),
  holiday('2027-04-13', ...SONGKRAN),
  holiday('2027-04-14', ...SONGKRAN),
  holiday('2027-04-15', ...SONGKRAN),
  holiday('2027-05-01', ...LABOUR, 'banks'),
  substitute('2027-05-03', ...LABOUR, 'banks'),
  holiday('2027-05-04', ...CORONATION),
  holiday('2027-05-20', ...VISAKHA),
  holiday('2027-06-03', ...QUEEN),
  holiday('2027-07-18', ...ASALHA),
  substitute('2027-07-19', ...ASALHA, 'banks'),
  holiday('2027-07-19', ...LENT, 'government'),
  holiday('2027-07-28', ...KING),
  holiday('2027-08-12', ...MOTHER),
  holiday('2027-10-13', ...RAMA_IX_MEMORIAL),
  holiday('2027-10-23', ...CHULALONGKORN),
  substitute('2027-10-25', ...CHULALONGKORN),
  holiday('2027-12-05', ...FATHER),
  substitute('2027-12-06', ...FATHER),
  holiday('2027-12-10', ...CONSTITUTION),
  holiday('2027-12-31', ...NEW_YEAR_EVE),
]
