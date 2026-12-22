import { createFileRoute, useNavigate } from '@tanstack/react-router'
import { useEffect, useState } from 'react'
import { takePendingApproval } from '../../lib/pending-approval'
import { supabase } from '../../utils/supabase'

export const Route = createFileRoute('/auth/callback')({
  component: Callback,
})

function Callback() {
  const navigate = useNavigate()
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const handleCallback = async () => {
      const params = new URL(window.location.href).searchParams
      const code = params.get('code')
      if (!code) {
        setError(
          params.get('error') === 'access_denied'
            ? 'Sign-in was cancelled.'
            : 'No authorization code found.',
        )
        return
      }
      const { error: exchangeError } =
        await supabase.auth.exchangeCodeForSession(code)
      if (exchangeError) {
        setError(exchangeError.message)
        return
      }
      // Not in the history: going back to it would show an error, as a code
      // works only once.
      const authorizationId = takePendingApproval()
      if (authorizationId) {
        navigate({
          to: '/oauth/consent',
          search: { authorization_id: authorizationId },
          replace: true,
        })
      } else {
        navigate({ to: '/', replace: true })
      }
    }
    handleCallback()
  }, [navigate])

  if (error) {
    return (
      <div className="flex flex-1 flex-col items-center justify-center gap-3 px-4 text-center">
        <p className="text-sm text-danger">{error}</p>
        <button
          onClick={() => navigate({ to: '/auth/login' })}
          className="btn btn-primary h-10 rounded-xl"
        >
          Back to login
        </button>
      </div>
    )
  }

  return (
    <div className="flex flex-1 items-center justify-center gap-3 p-4 text-sm text-base-content/70">
      <span className="loading loading-spinner loading-sm" />
      Authenticating...
    </div>
  )
}
