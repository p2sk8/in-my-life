import { AboutSection } from './settings/about-section'
import { AccessibilitySection } from './settings/accessibility-section'
import { AccountSection } from './settings/account-section'
import { AppNamesSection } from './settings/app-names-section'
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
      <AppNamesSection />
      <CategoryPickerSection />
      <AccessibilitySection />
      <AboutSection />
    </div>
  )
}
