/**
 * Today in Thailand as `YYYY-MM-DD`. The server runs on UTC, a day behind until
 * 7 in the morning.
 */
export const todayInBangkok = (now = new Date()) =>
  new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Bangkok' }).format(now)
