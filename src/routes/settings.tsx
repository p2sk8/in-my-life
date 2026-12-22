import { createFileRoute } from '@tanstack/react-router'
import { Page } from '../components/shared/page'
import { SettingsContent } from '../components/settings-content'

export const Route = createFileRoute('/settings')({
  component: Settings,
})

function Settings() {
  return (
    <Page>
      <div>
        <h1 className="font-display text-2xl md:text-3xl">Settings</h1>
        <p className="text-sm text-base-content/70 mt-1">
          Manage your account and preferences.
        </p>
      </div>

      <SettingsContent />
    </Page>
  )
}
