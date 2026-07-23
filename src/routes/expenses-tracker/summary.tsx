import { createFileRoute, useNavigate } from '@tanstack/react-router'
import { useQuery } from '@tanstack/react-query'
import { useState } from 'react'
import { ArrowLeft } from 'lucide-react'

import { requireAuth } from '#/lib/auth'
import { supabase } from '#/utils/supabase'
import { SummaryDashboard } from '#/components/expenses/summary-dashboard'
import { computeCategoryBreakdown } from '#/components/expenses/types'
import type { Expense } from '#/components/expenses/types'

export const Route = createFileRoute('/expenses-tracker/summary')({
  beforeLoad: async () => {
    await requireAuth()
  },
  component: SummaryPage,
})

const today = new Date()

function SummaryPage() {
  const navigate = useNavigate()
  const [monthOffset, setMonthOffset] = useState(0)

  const currentMonth = new Date(
    today.getFullYear(),
    today.getMonth() + monthOffset,
    1,
  )

  const { data: expenses } = useQuery({
    queryKey: ['expenses'],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('expenses')
        .select('*')
        .order('date', { ascending: false })
        .order('created_at', { ascending: false })
      if (error) throw error
      return data as Expense[]
    },
  })

  const monthlyExpenses =
    expenses?.filter((e) => {
      const d = new Date(e.date)
      return (
        d.getMonth() === currentMonth.getMonth() &&
        d.getFullYear() === currentMonth.getFullYear()
      )
    }) ?? []

  const totalIncome = monthlyExpenses
    .filter((e) => e.type === 'income')
    .reduce((sum, e) => sum + Number(e.amount), 0)

  const totalExpense = monthlyExpenses
    .filter((e) => e.type === 'expense')
    .reduce((sum, e) => sum + Number(e.amount), 0)

  const incomeBreakdown = computeCategoryBreakdown(monthlyExpenses, 'income')
  const expenseBreakdown = computeCategoryBreakdown(monthlyExpenses, 'expense')

  return (
    <div className="min-h-dvh bg-base-200">
      <div className="mx-auto max-w-lg px-4 py-6">
        <button
          onClick={() => navigate({ to: '/expenses-tracker' })}
          className="btn btn-ghost btn-sm mb-4 gap-2"
        >
          <ArrowLeft className="size-4" />
          Back
        </button>

        <div className="rounded-2xl border border-base-200 bg-base-100 p-5 shadow-xs">
          <SummaryDashboard
            currentMonth={currentMonth}
            totalIncome={totalIncome}
            totalExpense={totalExpense}
            incomeBreakdown={incomeBreakdown}
            expenseBreakdown={expenseBreakdown}
            onPrevMonth={() => setMonthOffset((m) => m - 1)}
            onNextMonth={() => setMonthOffset((m) => m + 1)}
          />
        </div>
      </div>
    </div>
  )
}
