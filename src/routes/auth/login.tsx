import { createFileRoute } from '@tanstack/react-router'
import { useAuth } from '../../components/auth-provider'

export const Route = createFileRoute('/auth/login')({
  component: Login,
})

function Login() {
  const { signInWithGoogle } = useAuth()

  return (
    <div className="flex min-h-screen items-center justify-center bg-base-200">
      <div className="card w-full max-w-sm bg-base-100 shadow-xl">
        <div className="card-body items-center text-center">
          <h1 className="card-title text-2xl">In My Life</h1>
          <p className="mb-4 text-base-content/70">Sign in to continue</p>
          <button onClick={signInWithGoogle} className="btn btn-primary w-full">
            Sign in with Google
          </button>
        </div>
      </div>
    </div>
  )
}
