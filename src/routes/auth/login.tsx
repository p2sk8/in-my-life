import { createFileRoute, Link } from '@tanstack/react-router'
import { useAuth } from '../../components/auth-provider'

export const Route = createFileRoute('/auth/login')({
  component: Login,
})

function Login() {
  const { signInWithGoogle } = useAuth()

  return (
    <div className="flex min-h-[calc(100dvh-3.25rem)] items-center justify-center px-4">
      <div className="w-full max-w-sm">
        <div className="rounded-xl border border-base-200 bg-base-100 px-6 py-8 md:px-8 md:py-10 text-center shadow-sm">
          <h1 className="font-['DM_Serif_Display'] text-3xl md:text-4xl">
            In My Life
          </h1>
          <p className="mt-2 text-sm text-base-content/50">
            Sign in to continue
          </p>
          <button
            onClick={signInWithGoogle}
            className="btn btn-primary mt-6 w-full transition-all duration-200 active:scale-[0.98]"
          >
            Sign in with Google
          </button>
        </div>
        <p className="mt-4 text-center text-xs text-base-content/30">
          <Link to="/" className="link link-hover">
            Back to home
          </Link>
        </p>
      </div>
    </div>
  )
}
