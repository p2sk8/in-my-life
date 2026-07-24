import { createFileRoute, useNavigate } from '@tanstack/react-router'
import { useEffect, useState } from 'react'
import { supabase } from '../../utils/supabase'

export const Route = createFileRoute('/auth/callback')({
  component: Callback,
})

function Callback() {
  const navigate = useNavigate()
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const handleCallback = async () => {
      const code = new URL(window.location.href).searchParams.get('code')
      if (!code) {
        setError('No authorization code found.')
        return
      }
      const { error: exchangeError } = await supabase.auth.exchangeCodeForSession(code)
      if (exchangeError) {
        setError(exchangeError.message)
        return
      }
      navigate({ to: '/' })
    }
    handleCallback()
  }, [navigate])

  if (error) {
    return (
      <div className="flex min-h-[calc(100dvh-3.25rem)] flex-col items-center justify-center gap-3 px-4 text-center">
        <p className="text-sm text-error">{error}</p>
        <button
          onClick={() => navigate({ to: '/auth/login' })}
          className="btn btn-primary btn-sm"
        >
          Back to login
        </button>
      </div>
    )
  }

  return <div className="flex min-h-[calc(100dvh-3.25rem)] items-center justify-center">Authenticating...</div>
}
