import { useEffect, useState } from 'react'

import type { TransactionInput } from '#/components/expenses/types'
import { useCreateExpense } from '#/queries/expenses'

/** Saving a new transaction, with an error message that clears itself. */
export function useAddExpense() {
  const create = useCreateExpense()
  const [errorMessage, setErrorMessage] = useState<string | null>(null)

  useEffect(() => {
    // Trying again clears it too.
    setErrorMessage(create.error?.message ?? null)
    if (!create.error) return
    const timer = setTimeout(() => setErrorMessage(null), 5000)
    return () => clearTimeout(timer)
  }, [create.error])

  return {
    add: (expense: TransactionInput, onSaved: () => void) =>
      create.mutate(expense, { onSuccess: onSaved }),
    added: create.isSuccess ? create.variables : null,
    isPending: create.isPending,
    errorMessage,
  }
}
