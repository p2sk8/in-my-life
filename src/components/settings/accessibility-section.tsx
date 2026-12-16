import { useReducedMotion } from '../reduced-motion-provider'
import { Section } from './section'

export function AccessibilitySection() {
  const { reducedMotion, setReducedMotion } = useReducedMotion()

  return (
    <Section title="Accessibility">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-medium">Reduce motion</p>
          <p className="text-xs text-base-content/50">
            Disable animations and transitions
          </p>
        </div>
        <input
          type="checkbox"
          className="toggle toggle-primary"
          checked={reducedMotion}
          onChange={(e) => setReducedMotion(e.target.checked)}
        />
      </div>
    </Section>
  )
}
