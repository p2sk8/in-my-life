import { Volume2 } from 'lucide-react'
import { useSyncExternalStore } from 'react'

const noChange = () => () => {}

/** Reads the word aloud with the browser's own voice: free, no key. */
export function SpeakButton({ word }: { word: string }) {
  const canSpeak = useSyncExternalStore(
    noChange,
    () => 'speechSynthesis' in window,
    // The server cannot speak, so the button appears after hydration.
    () => false,
  )
  if (!canSpeak) return null

  function speak() {
    const speech = window.speechSynthesis
    speech.cancel()
    const utterance = new SpeechSynthesisUtterance(word)
    utterance.lang = 'en-US'
    utterance.rate = 0.9
    const voices = speech.getVoices()
    const voice =
      voices.find(({ lang }) => lang === 'en-US') ??
      voices.find(({ lang }) => lang.startsWith('en'))
    if (voice) utterance.voice = voice
    speech.speak(utterance)
  }

  return (
    <button
      type="button"
      onClick={speak}
      aria-label={`Say “${word}”`}
      className="btn btn-ghost btn-circle btn-sm shrink-0 text-base-content/70"
    >
      <Volume2 className="size-4" aria-hidden="true" />
    </button>
  )
}
