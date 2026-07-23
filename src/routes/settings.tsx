import { createFileRoute } from '@tanstack/react-router'
import { SettingsContent } from '../components/settings-content'

export const Route = createFileRoute('/settings')({
  component: Settings,
})

function Settings() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-6 md:py-10 space-y-6">
      <div>
        <h1 className="font-display text-2xl md:text-3xl">Settings</h1>
        <p className="text-sm text-base-content/50 mt-1">
          Preview daisyUI components and colors for the current theme.
        </p>
      </div>

      <SettingsContent />
    </div>
  )
}
