import { AccessibilitySection } from './settings/accessibility-section'
import { AppColorsSection } from './settings/app-colors-section'
import { AccountSection } from './settings/account-section'
import { CategoryPickerSection } from './settings/category-picker-section'
import { Section } from './settings/section'
import { FontSelector } from './font-selector'
import { ThemeSelector } from './theme-selector'

export function SettingsContent({ onClose }: { onClose?: () => void }) {
  return (
    <div className="space-y-6">
      <AccountSection onClose={onClose} />
      <Section title="Theme">
        <ThemeSelector />
      </Section>
      <Section title="Font">
        <FontSelector />
      </Section>
      <AppColorsSection />
      <CategoryPickerSection />
      <AccessibilitySection />
    </div>
  )
}
