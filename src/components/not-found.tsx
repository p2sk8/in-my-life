import { Link } from '@tanstack/react-router'

export function NotFound() {
  return (
    <div className="flex flex-1 flex-col items-center justify-center p-8 text-center">
      <h1 className="font-display text-6xl md:text-8xl text-base-content/20">
        404
      </h1>
      <p className="mt-2 text-lg md:text-xl text-base-content/60 text-balance">
        This page went out of tune.
      </p>
      <Link to="/" className="btn btn-primary btn-sm md:btn-md mt-6">
        Play it again
      </Link>
    </div>
  )
}
