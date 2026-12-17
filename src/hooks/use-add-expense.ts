import { useEffect, useState } from 'react'

import { useCreateExpense } from '#/queries/expenses'

/** Saving a new transaction, with an error message that clears itself. */
export function useAddExpense() {
  const create = useCreateExpense()
  const [errorMessage, setErrorMessage] = useState<string | null>(null)

  useEffect(() => {
    if (create.isError) {
      setErrorMessage(create.error.message)
      const timer = setTimeout(() => setErrorMessage(null), 5000)
      return () => clearTimeout(timer)
    }
  }, [create.isError, create.error])

  return {
    add: create.mutate,
    added: create.isSuccess ? create.variables : null,
    isPending: create.isPending,
    errorMessage,
  }
}
