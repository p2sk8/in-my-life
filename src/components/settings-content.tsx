import { FontSelector } from './font-selector'
import { AboutSection } from './settings/about-section'
import { AccountSection } from './settings/account-section'
import { AgentsSection } from './settings/agents-section'
import { AppIconSetting } from './settings/app-icon-setting'
import { AppNamesSetting } from './settings/app-names-setting'
import { CategoryPickerSetting } from './settings/category-picker-setting'
import { ReducedMotionSetting } from './settings/reduced-motion-setting'
import { Section, SettingRow } from './settings/section'
import { ThemeSelector } from './theme-selector'

export function SettingsContent({
  onClose,
  isShown = true,
}: {
  onClose?: () => void
  /** False in the closed dialog, which is part of every page. */
  isShown?: boolean
}) {
  return (
    <div className="space-y-4">
      <AccountSection onClose={onClose} />
      <Section title="Appearance">
        <SettingRow label="Theme">
          <ThemeSelector />
        </SettingRow>
        <SettingRow label="Font">
          <FontSelector />
        </SettingRow>
        <AppIconSetting />
        <ReducedMotionSetting />
      </Section>
      <Section title="Apps">
        <AppNamesSetting />
        <CategoryPickerSetting />
      </Section>
      {/* It asks the server, so not before it is needed. */}
      {isShown && <AgentsSection />}
      <AboutSection />
    </div>
  )
}
