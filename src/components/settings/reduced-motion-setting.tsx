import { useReducedMotion } from '../reduced-motion-provider'
import { SettingRow } from './section'

export function ReducedMotionSetting() {
  const { reducedMotion, setReducedMotion } = useReducedMotion()

  return (
    <SettingRow
      label="Reduce motion"
      hint="Turn off animations and transitions."
      stacked={false}
    >
      <input
        type="checkbox"
        aria-label="Reduce motion"
        className="toggle toggle-primary"
        checked={reducedMotion}
        onChange={(e) => setReducedMotion(e.target.checked)}
      />
    </SettingRow>
  )
}
