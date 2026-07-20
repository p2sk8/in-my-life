import { Link, createFileRoute } from '@tanstack/react-router'
import { supabase } from '../utils/supabase'
import { useAuth } from '../components/auth-provider'

export const Route = createFileRoute('/')({
  loader: async () => {
    const { data: todos } = await supabase.from('todos').select()
    return { todos }
  },
  component: Home,
})

function Home() {
  const { todos } = Route.useLoaderData()
  const { user, isAuthenticated, signOut } = useAuth()

  return (
    <div className="p-8">
      {isAuthenticated && user && (
        <div className="mb-4 flex items-center gap-4">
          <span>Signed in as {user.email}</span>
          <button
            onClick={signOut}
            className="rounded bg-gray-200 px-3 py-1 text-sm hover:bg-gray-300"
          >
            Sign out
          </button>
        </div>
      )}

      <ul>
        {todos?.map((todo) => (
          <li key={todo.id}>{todo.name}</li>
        ))}
      </ul>
      <Link to="/test1">test1</Link>
    </div>
  )
}
