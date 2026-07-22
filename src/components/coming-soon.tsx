import type { ReactNode } from 'react'

interface ComingSoonProps {
  icon: ReactNode
  title: string
  description: string
}

export function ComingSoon({ icon, title, description }: ComingSoonProps) {
  return (
    <div className="mx-auto max-w-lg px-4 py-16 text-center">
      <div className="relative">
        <div className="absolute -inset-x-4 -inset-y-8 rounded-3xl bg-gradient-to-b from-primary/5 to-transparent" />
        <div className="relative flex flex-col items-center gap-4">
          <div className="flex size-16 items-center justify-center rounded-xl bg-primary/10 text-primary/40 shadow-sm md:size-20">
            {icon}
          </div>
          <h1 className="font-['DM_Serif_Display'] text-2xl md:text-3xl">
            {title}
          </h1>
          <p className="text-sm text-base-content/50">{description}</p>
        </div>
      </div>
    </div>
  )
}
