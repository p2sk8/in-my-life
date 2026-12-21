import { useAppNames } from '../app-names/app-names-provider'
import type { NameLanguage } from '../app-names/names'
import { Section } from './section'

const LANGUAGES: { value: NameLanguage; label: string }[] = [
  { value: 'en', label: 'English' },
  { value: 'th', label: 'ไทย' },
]

export function AppNamesSection() {
  const { language, setLanguage } = useAppNames()

  return (
    <Section title="App names">
      <p className="text-sm text-base-content/60">
        Choose the language of the app names.
      </p>
      <div role="group" aria-label="App names language" className="join w-full">
        {LANGUAGES.map(({ value, label }) => (
          <button
            key={value}
            type="button"
            lang={value}
            aria-pressed={language === value}
            onClick={() => setLanguage(value)}
            className={`btn btn-sm join-item flex-1 ${language === value ? 'btn-primary' : ''}`}
          >
            {label}
          </button>
        ))}
      </div>
    </Section>
  )
}
