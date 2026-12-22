import { useEffect, useRef, useState } from 'react'

import { dateToString } from '#/components/expenses/types'

/**
 * Calls back with the new date once the day has changed. An installed app can
 * stay open for days, asleep, so it also looks when the app is shown again.
 */
export function useNewDay(onNewDay: (today: Date) => void) {
  const callback = useRef(onNewDay)
  useEffect(() => {
    callback.current = onNewDay
  })

  useEffect(() => {
    let shown = dateToString(new Date())
    const check = () => {
      const now = new Date()
      if (dateToString(now) === shown) return
      shown = dateToString(now)
      callback.current(now)
    }
    const timer = setInterval(check, 60_000)
    document.addEventListener('visibilitychange', check)
    return () => {
      clearInterval(timer)
      document.removeEventListener('visibilitychange', check)
    }
  }, [])
}

/** Today, moving on by itself. Not for pages the server renders. */
export function useToday(): Date {
  const [today, setToday] = useState(() => new Date())
  useNewDay(setToday)
  return today
}
