import { FontSelector } from './font-selector'
import { AboutSection } from './settings/about-section'
import { AccountSection } from './settings/account-section'
import { AppNamesSetting } from './settings/app-names-setting'
import { CategoryPickerSetting } from './settings/category-picker-setting'
import { ReducedMotionSetting } from './settings/reduced-motion-setting'
import { Section, SettingRow } from './settings/section'
import { ThemeSelector } from './theme-selector'

export function SettingsContent({ onClose }: { onClose?: () => void }) {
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
        <ReducedMotionSetting />
      </Section>
      <Section title="Apps">
        <AppNamesSetting />
        <CategoryPickerSetting />
      </Section>
      <AboutSection />
    </div>
  )
}
