import type { ReactNode } from 'react'

interface ComingSoonProps {
  icon: ReactNode
  title: string
  description: string
}

export function ComingSoon({ icon, title, description }: ComingSoonProps) {
  return (
    <div className="mx-auto max-w-lg px-4 py-16 text-center">
      <div className="flex flex-col items-center gap-4 rounded-3xl border border-base-300 bg-gradient-to-b from-primary/5 to-transparent px-6 py-12">
        <div className="flex size-16 items-center justify-center rounded-xl tint-primary/10 text-primary/40 shadow-sm md:size-20">
          {icon}
        </div>
        <h1 className="font-display text-2xl md:text-3xl">{title}</h1>
        <p className="text-sm text-base-content/70">{description}</p>
      </div>
    </div>
  )
}
