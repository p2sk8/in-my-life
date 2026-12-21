import { CodeXml, ExternalLink } from 'lucide-react'

import { Section } from './section'

export function AboutSection() {
  return (
    <Section title="About">
      <a
        href="https://github.com/p2sk8/in-my-life"
        target="_blank"
        rel="noreferrer"
        className="btn btn-ghost h-auto w-full justify-between border border-base-300 py-3 text-left font-normal"
      >
        <span className="flex min-w-0 items-center gap-3">
          <CodeXml className="size-5 shrink-0" aria-hidden="true" />
          <span>
            <span className="block text-sm font-medium">Source code</span>
            <span className="block text-xs text-base-content/50">
              View this app on GitHub
            </span>
          </span>
        </span>
        <ExternalLink
          className="size-4 shrink-0 text-base-content/40"
          aria-hidden="true"
        />
      </a>
    </Section>
  )
}
