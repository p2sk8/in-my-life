import { createContext, useContext, useEffect, useState } from 'react'
import type { ReactNode } from 'react'
import { useQueryClient } from '@tanstack/react-query'
import { useRouter } from '@tanstack/react-router'
import type { User } from '@supabase/supabase-js'
import { clearHomeCookies } from '../lib/home-cookies'
import { setPendingApproval } from '../lib/pending-approval'

// Load the Supabase client lazily so it stays out of the initial JS bundle.
const getSupabase = () => import('../utils/supabase').then((m) => m.supabase)

interface AuthContextValue {
  user: User | null
  isAuthenticated: boolean
  isPending: boolean
  /** Given an agent's request, comes back to it after signing in. */
  signInWithGoogle: (authorizationId?: string) => Promise<void>
  signOut: () => Promise<void>
}

const AuthContext = createContext<AuthContextValue | null>(null)

export function AuthProvider({ children }: { children: ReactNode }) {
  const queryClient = useQueryClient()
  const router = useRouter()
  const [user, setUser] = useState<User | null>(null)
  const [isPending, setIsPending] = useState(true)

  useEffect(() => {
    let unsubscribe: (() => void) | undefined
    let cancelled = false

    void getSupabase().then((supabase) => {
      if (cancelled) return
      const {
        data: { subscription },
      } = supabase.auth.onAuthStateChange((event, session) => {
        setUser(session?.user ?? null)
        setIsPending(false)
        if (!session) clearHomeCookies()
        if (event === 'SIGNED_OUT') {
          // Also covers an expired session and signing out in another tab.
          // Rerunning the route guards leaves private pages, whose data would
          // otherwise stay on screen. Deferred, as Supabase must not be called
          // from inside this callback.
          setTimeout(() => {
            queryClient.clear()
            void router.invalidate()
          })
        }
      })
      unsubscribe = () => subscription.unsubscribe()
    })

    return () => {
      cancelled = true
      unsubscribe?.()
    }
  }, [queryClient, router])

  async function signInWithGoogle(authorizationId?: string) {
    setPendingApproval(authorizationId ?? null)
    const supabase = await getSupabase()
    await supabase.auth.signInWithOAuth({
      provider: 'google',
      options: {
        redirectTo: `${window.location.origin}/auth/callback`,
      },
    })
  }

  async function signOut() {
    const supabase = await getSupabase()
    const { error } = await supabase.auth.signOut()
    // Signing out everywhere needs the network; this device never does.
    if (error) await supabase.auth.signOut({ scope: 'local' })
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: !!user,
        isPending,
        signInWithGoogle,
        signOut,
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider')
  return ctx
}
