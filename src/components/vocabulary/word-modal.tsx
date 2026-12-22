import { useQuery } from '@tanstack/react-query'
import { ImageIcon } from 'lucide-react'
import { useState } from 'react'

import { ErrorAlert } from '#/components/error-alert'
import { Modal } from '#/components/modal'
import { dictionaryQueryOptions, firstMeaning } from '#/queries/dictionary'
import { reportPicture } from '#/queries/pictures'
import { useSaveWord } from '#/queries/vocabulary'
import { MarkButtons } from './mark-buttons'
import { PictureChooser } from './picture-chooser'
import { newSavedWord } from './types'
import type {
  SavedWord,
  WordEntry,
  WordPicture as Picture,
  WordStatus,
} from './types'
import { useWordPictures } from './use-word-pictures'
import { SpeakButton } from './speak-button'
import { ThaiMeaning } from './thai-meaning'
import { WordNote } from './word-note'
import { WordPictures } from './word-pictures'
import { showWord } from './words'

interface WordDetailsProps {
  word: string
  /** From the frequency list or the user's words; undefined for a new word. */
  entry: WordEntry | undefined
  saved: SavedWord | undefined
}

/** The inside of the word modal. */
export function WordDetails({ word, entry, saved }: WordDetailsProps) {
  const save = useSaveWord()
  const dictionary = useQuery(dictionaryQueryOptions(word))
  const savedPicture = saved?.image ?? null
  // The words of the list have a scene that fits their meaning.
  const scene = entry ? entry.scene : word
  const [chosen, setChosen] = useState<Picture | null>(null)
  const [isChoosing, setIsChoosing] = useState(false)
  const {
    main: shown,
    pictures,
    isLoading,
  } = useWordPictures(word, scene, chosen ?? savedPicture, !!chosen)
  const meaning = entry?.meaning || firstMeaning(dictionary.data)
  const status = saved?.status ?? 'unmarked'
  const isMissing = dictionary.data === null && !entry?.meaning

  function mark(next: WordStatus) {
    const image = next === 'learning' || next === 'later' ? shown : savedPicture
    if (image && image.url !== savedPicture?.url) reportPicture(image)
    save.mutate({
      ...(saved ?? newSavedWord({ word, meaning }, next)),
      status: next,
      image,
    })
  }

  function choose(picture: Picture) {
    setChosen(picture)
    setIsChoosing(false)
    if (saved && saved.status !== 'unmarked') {
      reportPicture(picture)
      save.mutate({ ...saved, image: picture })
    }
  }

  return (
    <>
      <Modal.Header>
        <div className="min-w-0">
          <Modal.Title className="truncate">{showWord(word)}</Modal.Title>
          <p className="text-xs text-base-content/65">
            {[
              dictionary.data?.phonetic,
              entry?.rank && `#${entry.rank} most used`,
            ]
              .filter(Boolean)
              .join(' · ')}
          </p>
        </div>
        <div className="flex items-center gap-1">
          {!isMissing && <SpeakButton word={word} />}
          <Modal.Close />
        </div>
      </Modal.Header>
      <Modal.Body className="space-y-4">
        {isMissing ? (
          <p className="py-6 text-center text-sm text-base-content/70">
            No meaning found for “{word}”. Check the spelling.
          </p>
        ) : (
          <>
            <div className="space-y-1">
              <WordPictures
                // Back to the first picture once another is chosen.
                key={chosen?.url}
                pictures={pictures}
                isLoading={isLoading}
              />
              {isChoosing ? (
                <PictureChooser scene={scene ?? word} onChoose={choose} />
              ) : (
                !isLoading && (
                  <button
                    type="button"
                    onClick={() => setIsChoosing(true)}
                    className="btn btn-ghost btn-xs -ml-2 text-base-content/70"
                  >
                    <ImageIcon className="size-3.5" aria-hidden="true" />
                    {shown ? 'Change picture' : 'Add a picture'}
                  </button>
                )
              )}
            </div>
            {entry?.meaning && <p className="text-base">{entry.meaning}</p>}
            <ThaiMeaning word={word} saved={saved} editable />
            <WordNote word={word} saved={saved} meaning={meaning} />
            <MarkButtons
              word={word}
              status={status}
              onMark={mark}
              disabled={!meaning}
              wide
            />
            {save.isError && (
              <ErrorAlert message="Couldn't save. Please try again." />
            )}
            {dictionary.isPending && (
              <span
                role="status"
                aria-label="Loading meanings"
                className="loading loading-spinner loading-sm"
              />
            )}
            {dictionary.isError && (
              <ErrorAlert
                message="Couldn't load the dictionary."
                onRetry={() => void dictionary.refetch()}
              />
            )}
            {dictionary.data && (
              <div className="space-y-3 border-t border-base-300 pt-3">
                {dictionary.data.parts.map(({ partOfSpeech, senses }) => (
                  <section key={partOfSpeech}>
                    <h3 className="text-xs font-medium text-base-content/65">
                      {partOfSpeech}
                    </h3>
                    <ol className="mt-1 list-decimal space-y-1.5 pl-5 text-sm">
                      {senses.map((sense, i) => (
                        <li key={i}>
                          {sense.meaning}
                          {sense.example && (
                            <span className="block text-base-content/65 italic">
                              {sense.example}
                            </span>
                          )}
                        </li>
                      ))}
                    </ol>
                  </section>
                ))}
                <p className="text-xs text-base-content/65">
                  From{' '}
                  <a
                    href={dictionary.data.sourceUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="link"
                  >
                    Wiktionary
                  </a>{' '}
                  (CC BY-SA 4.0) through{' '}
                  <a
                    href="https://freedictionaryapi.com"
                    target="_blank"
                    rel="noreferrer"
                    className="link"
                  >
                    FreeDictionaryAPI
                  </a>
                </p>
              </div>
            )}
          </>
        )}
      </Modal.Body>
    </>
  )
}
