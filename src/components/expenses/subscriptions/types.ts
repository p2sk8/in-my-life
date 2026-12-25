import type { Schedule } from './schedule'

export interface Subscription extends Schedule {
  id: number
  user_id: string
  name: string
  amount: number
  category: string
  tag_ids: number[]
  paused: boolean
  /** The next date the database will add, unless paused or ended. */
  next_date: string
  created_at: string
}

/** Fields the form submits. */
export type SubscriptionInput = Pick<
  Subscription,
  | 'name'
  | 'amount'
  | 'category'
  | 'tag_ids'
  | 'frequency'
  | 'first_date'
  | 'pay_day'
  | 'end_date'
>

/** A new one also says whether dates that have passed are added. */
export type NewSubscription = SubscriptionInput & { add_past: boolean }

export const hasEnded = ({ next_date, end_date }: Subscription) =>
  end_date !== null && next_date > end_date

/** What the running ones cost a month; a yearly one counts as a twelfth. */
export function monthlyTotal(subscriptions: Subscription[]): number {
  return subscriptions
    .filter((s) => !s.paused && !hasEnded(s))
    .reduce(
      (sum, s) => sum + Number(s.amount) / (s.frequency === 'yearly' ? 12 : 1),
      0,
    )
}
