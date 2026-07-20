import { createFileRoute, useNavigate } from '@tanstack/react-router'
import { useEffect } from 'react'
import { supabase } from '../../utils/supabase'

export const Route = createFileRoute('/auth/callback')({
  component: Callback,
})

function Callback() {
  const navigate = useNavigate()

  useEffect(() => {
    const handleCallback = async () => {
      const code = new URL(window.location.href).searchParams.get('code')
      if (code) {
        await supabase.auth.exchangeCodeForSession(code)
      }
      navigate({ to: '/' })
    }
    handleCallback()
  }, [navigate])

  return <div>Authenticating...</div>
}
