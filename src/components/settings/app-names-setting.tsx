import { useAppNames } from '../app-names/app-names-provider'
import type { NameLanguage } from '../app-names/names'
import { SettingRow } from './section'
import { Segmented } from '#/components/shared/segmented'

const LANGUAGES: { value: NameLanguage; label: string; lang: string }[] = [
  { value: 'en', label: 'English', lang: 'en' },
  { value: 'th', label: 'ไทย', lang: 'th' },
]

export function AppNamesSetting() {
  const { language, setLanguage } = useAppNames()

  return (
    <SettingRow label="App names" hint="The language of the app names.">
      <Segmented
        label="App names language"
        options={LANGUAGES}
        value={language}
        onChange={setLanguage}
      />
    </SettingRow>
  )
}
