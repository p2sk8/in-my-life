import { fireEvent, screen, waitFor, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import type { ComponentType, ReactNode } from 'react'
import type * as Router from '@tanstack/react-router'

import { Route as ListRoute } from '../../../routes/vocabulary-builder/index'
import type * as Cartoons from '../../vocabulary/cartoons'
import { loadOtherLists } from '../../vocabulary/load-words'
import { ReviewPage as Review } from '../../vocabulary/review-session'
import { newSavedWord } from '../../vocabulary/types'
import type { SavedWord, WordPicture } from '../../vocabulary/types'
import wordList from '../../vocabulary/word-list.json'
import { createFakeSupabase } from './fake-supabase'
import { renderPage, stubBrowserApis } from './render-page'

const fake = vi.hoisted((): { client: unknown } => ({ client: null }))
const unsplash = vi.hoisted(() => ({
  searchPictures: vi.fn(),
  reportPictureUse: vi.fn(),
}))
const hiddenCartoon = vi.hoisted(() => ({ word: null as string | null }))
vi.mock('../../vocabulary/cartoons', async (importOriginal) => {
  const actual = await importOriginal<typeof Cartoons>()
  return {
    ...actual,
    cartoonOf: (word: string) =>
      word === hiddenCartoon.word ? null : actual.cartoonOf(word),
  }
})
vi.mock('#/utils/supabase', () => ({
  get supabase() {
    return fake.client
  },
}))
vi.mock('#/lib/auth', () => ({ requireAuth: vi.fn() }))
vi.mock('#/lib/unsplash', () => unsplash)
vi.mock('@tanstack/react-start/server', () => ({ getCookie: () => undefined }))
vi.mock('@tanstack/react-router', async (importOriginal) => ({
  ...(await importOriginal<typeof Router>()),
  Link: ({ children }: { children: ReactNode }) => <a href="/">{children}</a>,
}))

const db = createFakeSupabase()
fake.client = db
const ListPage = ListRoute.options.component as ComponentType
const ReviewPage = () => <Review />
const PracticePage = () => <Review mode="practice" />

const picture = (n: number): WordPicture => ({
  url: `https://images.unsplash.com/${n}`,
  alt: `Picture ${n}`,
  unsplash: {
    photographer: `Person ${n}`,
    photographer_url: 'https://unsplash.com/@p',
    page_url: 'https://unsplash.com/photos/p',
    download_url: `https://api.unsplash.com/photos/${n}/download`,
  },
})

const commonsPicture: WordPicture = {
  url: 'https://upload.wikimedia.org/a.jpg',
  alt: '',
  wikimedia: {
    author: 'Ann',
    license: 'CC BY-SA 4.0',
    page_url: 'https://commons.wikimedia.org/wiki/File:A.jpg',
  },
}
const commonsPage = {
  index: 1,
  imageinfo: [
    {
      thumburl: commonsPicture.url,
      descriptionurl: commonsPicture.wikimedia?.page_url,
      width: 600,
      height: 400,
      extmetadata: {
        Artist: { value: '<a href="//x">Ann</a>' },
        LicenseShortName: { value: 'CC BY-SA 4.0' },
      },
    },
  ],
}

let nextId = 1
const learning = (
  word: string,
  meaning: string,
  changes: Partial<SavedWord> = {},
) => ({
  id: nextId++,
  ...newSavedWord({ word, meaning }, 'learning'),
  ...changes,
})
const savedRow = (word: string) =>
  db.tables.vocabulary_words.find((row) => row.word === word)

const openExplore = async () =>
  userEvent
    .setup()
    .click(
      await screen.findByRole(
        'button',
        { name: /^Explore \d/ },
        { timeout: 15_000 },
      ),
    )

const markGroup = (word: string) =>
  screen.findByRole('group', { name: `Mark ${word}` }, { timeout: 15_000 })

beforeEach(() => {
  hiddenCartoon.word = null
  stubBrowserApis()
  db.reset()
  db.tables.vocabulary_words = []
  localStorage.clear()
  // Most tests use the whole list; one tests the batches.
  localStorage.setItem('vocabulary-explore-view', 'list')
  vi.unstubAllGlobals()
  unsplash.searchPictures.mockReset().mockResolvedValue([])
  unsplash.reportPictureUse.mockReset().mockResolvedValue(undefined)
  vi.stubGlobal('fetch', (url: string) =>
    Promise.resolve(
      Response.json({
        entries: url.endsWith('/stubble')
          ? [
              {
                partOfSpeech: 'noun',
                pronunciations: [{ type: 'ipa', text: '/ˈstʌbəl/' }],
                senses: [{ definition: 'Cut stalks left in a field.' }],
              },
            ]
          : [],
      }),
    ),
  )
})

afterEach(() => {
  hiddenCartoon.word = null
})

describe('Vocabulary list', () => {
  it('moves words between the lists', async () => {
    const user = userEvent.setup()
    renderPage(ListPage)
    await openExplore()
    await user.click(
      within(await markGroup('the')).getByRole('button', { name: 'Known' }),
    )
    await user.click(
      within(await markGroup('and')).getByRole('button', { name: 'Learn' }),
    )

    expect(screen.queryByRole('group', { name: 'Mark the' })).toBeNull()
    expect(
      await screen.findByRole('heading', { name: '1 card to review' }),
    ).toBeInTheDocument()
    await waitFor(() => expect(savedRow('and')?.status).toBe('learning'))
    expect(savedRow('the')?.status).toBe('known')

    // A marked word needs a second tap, on the same button.
    await user.click(screen.getByRole('button', { name: /^Known 1$/ }))
    const marks = within(await markGroup('the'))
    await user.click(marks.getByRole('button', { name: 'Known' }))
    await user.click(marks.getByRole('button', { name: 'Learn' }))
    expect(screen.getByRole('button', { name: /^Known 1$/ })).toBeVisible()
    expect(marks.getByRole('button', { name: 'Known' })).toBeVisible()
    await user.click(marks.getByRole('button', { name: 'Known' }))
    await user.click(marks.getByRole('button', { name: /^Known:\s?Tap again/ }))
    expect(
      screen.getByRole('button', { name: /^Explore 2,808$/ }),
    ).toBeInTheDocument()
    await waitFor(() => expect(savedRow('the')?.status).toBe('unmarked'))
  })

  it('opens on the learning list, and explores by group', async () => {
    const user = userEvent.setup()
    db.tables.vocabulary_words = [
      learning('be', 'to exist'),
      ...wordList
        .slice(0, 100)
        .filter(([word]) => word !== 'be')
        .map(([word, meaning]) => learning(word, meaning, { status: 'known' })),
    ]
    renderPage(ListPage)
    expect(await markGroup('be')).toBeInTheDocument()
    expect(screen.getAllByRole('group', { name: /^Mark/ })).toHaveLength(1)

    await openExplore()
    // The first group is finished, so the next one opens.
    expect(await markGroup(wordList[100][0])).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /^101–300/ })).toHaveAttribute(
      'aria-pressed',
      'true',
    )
    await user.click(screen.getByRole('button', { name: 'First 100 100/100' }))
    expect(screen.getByText(/You have sorted all of these/)).toBeInTheDocument()
    await user.click(screen.getByRole('button', { name: /^101–300/ }))
    // By label and text, as finding 200 rows by role takes many seconds.
    const marks = () => screen.queryAllByLabelText(/^Mark /)
    // Each group has its own words, not those of the one before.
    expect(screen.queryByLabelText('Mark the')).toBeNull()
    // Fifty at a time, and never past the group.
    for (let i = 0; i < 3; i++) {
      expect(marks()).toHaveLength(50 * (i + 1))
      await user.click(screen.getByText('Show more'))
    }
    expect(marks()).toHaveLength(200)
    expect(screen.queryByText('Show more')).toBeNull()
  })

  it('marks the words that have a cartoon', async () => {
    db.tables.vocabulary_words = [
      learning('spite', 'a wish to hurt someone'),
      learning('be', 'to exist'),
    ]
    renderPage(ListPage)
    const rowOf = async (word: string) =>
      within((await markGroup(word)).closest('li') as HTMLElement)
    expect((await rowOf('spite')).getByText('Has a cartoon')).toBeVisible()
    expect((await rowOf('be')).queryByText('Has a cartoon')).toBeNull()
  })

  it('leads a new user to explore', async () => {
    renderPage(ListPage)
    await userEvent
      .setup()
      .click(
        await screen.findByRole(
          'button',
          { name: 'Explore words' },
          { timeout: 15_000 },
        ),
      )
    expect(await markGroup('the')).toBeInTheDocument()
  })

  it('puts the word back when saving fails', async () => {
    const user = userEvent.setup()
    db.failures.upsert = 'offline'
    renderPage(ListPage)
    await openExplore()
    await user.click(
      within(await markGroup('the')).getByRole('button', { name: 'Known' }),
    )
    expect(await screen.findByRole('alert')).toHaveTextContent("Couldn't save.")
    expect(await markGroup('the')).toBeInTheDocument()
  })

  it('looks up a word that is not on the list and learns it', async () => {
    const user = userEvent.setup()
    unsplash.searchPictures.mockResolvedValue([picture(1), picture(2)])
    renderPage(ListPage)
    await openExplore()
    await markGroup('the')
    await user.type(screen.getByRole('searchbox'), 'Stubble{Enter}')

    const dialog = screen.getByRole('dialog')
    expect(
      await within(dialog).findByText('Cut stalks left in a field.'),
    ).toBeInTheDocument()
    expect(within(dialog).getByText('/ˈstʌbəl/')).toBeInTheDocument()
    // Not on the lists, so no Thai until the user writes some.
    expect(within(dialog).queryByText(/[\u0E00-\u0E7F]/)).toBeNull()
    expect(await within(dialog).findByAltText('Picture 1')).toBeInTheDocument()

    await user.click(within(dialog).getByRole('button', { name: 'Learn' }))
    await waitFor(() =>
      expect(savedRow('stubble')).toMatchObject({
        status: 'learning',
        meaning: 'Cut stalks left in a field.',
        image: { url: 'https://images.unsplash.com/1' },
      }),
    )
    expect(unsplash.reportPictureUse).toHaveBeenCalledTimes(1)

    unsplash.searchPictures.mockResolvedValue([picture(3)])
    await user.click(
      within(dialog).getByRole('button', { name: 'Change picture' }),
    )
    const search = within(dialog).getByRole('searchbox')
    await user.clear(search)
    await user.type(search, 'wheat field{Enter}')
    expect(unsplash.searchPictures).toHaveBeenLastCalledWith({
      data: 'wheat field',
    })
    await user.click(await within(dialog).findByAltText('Picture 3'))
    expect(await within(dialog).findByAltText('Picture 3')).toBeInTheDocument()
    await waitFor(() =>
      expect(savedRow('stubble')?.image).toMatchObject({ alt: 'Picture 3' }),
    )
  })

  it('searches for a scene that fits the meaning, or for nothing', async () => {
    // Every General word with a scene now has a cartoon.
    hiddenCartoon.word = 'say'
    const user = userEvent.setup()
    unsplash.searchPictures.mockResolvedValue([picture(1)])
    renderPage(ListPage)
    await openExplore()
    await user.click(await screen.findByRole('button', { name: /^say\s?#/ }))
    expect(await screen.findByAltText('Picture 1')).toBeInTheDocument()
    expect(unsplash.searchPictures).toHaveBeenCalledExactlyOnceWith({
      data: 'person talking to friend',
    })

    await user.click(screen.getByRole('button', { name: 'Close' }))
    await user.click(screen.getByRole('button', { name: /^the\s?#/ }))
    expect(
      await screen.findByRole('button', { name: 'Add a picture' }),
    ).toBeInTheDocument()
    expect(unsplash.searchPictures).toHaveBeenCalledTimes(1)
  })

  it('uses the links already saved instead of searching', async () => {
    // Every General word with a scene now has a cartoon.
    hiddenCartoon.word = 'say'
    const scene = 'person talking to friend'
    const user = userEvent.setup()
    db.tables.word_pictures = [
      { id: 1, scene, source: 'unsplash', pictures: [picture(7)] },
      { id: 2, scene, source: 'wikimedia', pictures: [commonsPicture] },
      { id: 3, scene: 'other', source: 'unsplash', pictures: [picture(8)] },
    ]
    renderPage(ListPage)
    await openExplore()
    await user.click(await screen.findByRole('button', { name: /^say\s?#/ }))
    expect(await screen.findByAltText('Picture 7')).toBeInTheDocument()
    expect(unsplash.searchPictures).not.toHaveBeenCalled()

    // The second picture is one swipe or tap away.
    const second = await screen.findByRole('button', { name: 'Picture 2 of 2' })
    expect(second).toHaveAttribute('aria-current', 'false')
    await user.click(second)
    expect(second).toHaveAttribute('aria-current', 'true')
    expect(
      screen.getByRole('link', { name: 'Wikimedia Commons' }),
    ).toHaveAttribute('href', commonsPicture.wikimedia?.page_url)

    // One that no longer loads goes, and with it the need to choose.
    fireEvent.error(screen.getByAltText('Picture 7'))
    expect(screen.queryByRole('button', { name: /^Picture/ })).toBeNull()
  })

  it('shows the cartoon of a word first, and saves the photo', async () => {
    unsplash.searchPictures.mockResolvedValue([picture(1)])
    db.tables.vocabulary_words = [learning('spite', 'a wish to hurt someone')]
    renderPage(ReviewPage)

    // The photos stay a swipe away, and the front does not say what it shows.
    await screen.findByRole('button', { name: 'Picture 2 of 2' })
    const [first, second] = screen.getAllByAltText('Hint for this word')
    expect(first).toHaveAttribute('src', expect.stringContaining('spite'))
    expect(second).toHaveAttribute('src', picture(1).url)
    expect(screen.getByText('Drawn by Claude')).toBeInTheDocument()
  })

  it('finds a second picture on Wikimedia and saves its link', async () => {
    // Every General word with a scene now has a cartoon.
    hiddenCartoon.word = 'say'
    const user = userEvent.setup()
    const answer = vi.fn((url: string) =>
      Promise.resolve(
        Response.json(
          url.startsWith('https://commons.wikimedia.org/')
            ? { query: { pages: [commonsPage] } }
            : { entries: [] },
        ),
      ),
    )
    vi.stubGlobal('fetch', answer)
    renderPage(ListPage)
    await openExplore()
    await user.click(await screen.findByRole('button', { name: /^say\s?#/ }))
    expect(
      await screen.findByRole('link', { name: 'Wikimedia Commons' }),
    ).toBeInTheDocument()
    await waitFor(() =>
      expect(db.tables.word_pictures).toMatchObject([
        {
          scene: 'person talking to friend',
          source: 'wikimedia',
          pictures: [commonsPicture],
        },
      ]),
    )
  })

  it('explores another list and remembers it', async () => {
    const user = userEvent.setup()
    renderPage(ListPage)
    await openExplore()
    await user.click(screen.getByRole('button', { name: 'Word list: General' }))
    await user.click(
      screen.getByRole('button', { name: /^Bible.*\/1,000 sorted$/ }),
    )
    const marks = within(await markGroup('priest'))
    expect(
      screen.getByRole('button', { name: /^Explore 1,000$/ }),
    ).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /^501–1000/ })).toBeVisible()
    expect(
      screen.getByRole('button', { name: 'First 100 0/100' }),
    ).toBeInTheDocument()

    await user.click(marks.getByRole('button', { name: 'Learn' }))
    await waitFor(() =>
      expect(savedRow('priest')).toMatchObject({
        status: 'learning',
        meaning: 'a person who leads religious ceremonies',
      }),
    )
    expect(
      screen.getByRole('button', { name: /^Explore 999$/ }),
    ).toBeInTheDocument()
    expect(localStorage.getItem('vocabulary-list')).toBe('bible')
    expect(
      await screen.findByRole('button', { name: 'First 100 1/100' }),
    ).toBeInTheDocument()
    expect(screen.getByText(/^1 of 1,000 sorted/)).toBeInTheDocument()
    await user.click(screen.getByRole('button', { name: 'Word list: Bible' }))
    expect(
      screen.getByRole('button', { name: /^Bible.*1\/1,000 sorted$/ }),
    ).toBeInTheDocument()
  })

  it('opens a list with words left, and shows which are finished', async () => {
    const user = userEvent.setup()
    db.tables.vocabulary_words = wordList.map(([word, meaning]) =>
      learning(word, meaning, { status: 'known' }),
    )
    renderPage(ListPage)
    await openExplore()
    const picker = await screen.findByRole(
      'button',
      { name: 'Word list: Spoken' },
      { timeout: 15_000 },
    )
    await user.click(picker)
    expect(
      screen.getByRole('button', {
        name: /^General.*All 2,809\/2,809 sorted$/,
      }),
    ).toBeInTheDocument()

    // Words on several lists count once.
    const lists = await loadOtherLists()
    const all = new Set([
      ...wordList.map(([word]) => word),
      ...Object.values(lists.lists).flat(),
    ])
    expect(
      screen.getByText(
        `2,809/${all.size.toLocaleString('en-US')} distinct words explored`,
      ),
    ).toBeInTheDocument()

    // A finished list still opens when it is chosen.
    await user.click(screen.getByRole('button', { name: /^General/ }))
    expect(screen.getByText(/You have sorted all of these/)).toBeInTheDocument()
    expect(
      screen.getByRole('button', { name: 'Word list: General' }),
    ).toBeInTheDocument()
  }, 30_000)

  it('takes a pasted link once it proves to be a picture', async () => {
    const user = userEvent.setup()
    db.tables.vocabulary_words = [learning('be', 'to exist')]
    renderPage(ListPage)
    await user.click(
      await screen.findByRole(
        'button',
        { name: /^be\s?#/ },
        { timeout: 15_000 },
      ),
    )
    await user.click(screen.getByRole('button', { name: 'Add a picture' }))
    const box = screen.getByRole('searchbox', { name: /paste a link/ })
    const paste = async (text: string) => {
      await user.clear(box)
      await user.click(box)
      await user.paste(text)
      await user.keyboard('{Enter}')
    }

    // Not https, then a web page: neither is saved or searched for.
    await paste('javascript:alert(1)')
    expect(screen.getByRole('alert')).toHaveTextContent('doesn’t open')
    await paste('https://example.com/page')
    fireEvent.error(screen.getByAltText('From your link'))
    expect(screen.getByRole('alert')).toHaveTextContent('doesn’t open')
    expect(savedRow('be')?.image).toBeNull()

    await paste(' https://example.com/My-Cat.jpg?size=L ')
    fireEvent.load(screen.getByAltText('From your link'))
    await waitFor(() =>
      expect(savedRow('be')?.image).toEqual({
        url: 'https://example.com/My-Cat.jpg?size=L',
        alt: '',
      }),
    )
    expect(
      screen.getByRole('button', { name: 'Change picture' }),
    ).toBeInTheDocument()
    expect(unsplash.reportPictureUse).not.toHaveBeenCalled()
    expect(unsplash.searchPictures).not.toHaveBeenCalledWith({
      data: expect.stringContaining('example'),
    })
  })

  it('reads the word aloud, and keeps the user’s Thai meaning', async () => {
    const user = userEvent.setup()
    const speak = vi.fn()
    vi.stubGlobal('speechSynthesis', {
      speak,
      cancel: vi.fn(),
      getVoices: () => [{ lang: 'en-GB' }, { lang: 'en-US', name: 'US' }],
    })
    vi.stubGlobal(
      'SpeechSynthesisUtterance',
      class {
        lang = ''
        rate = 1
        voice: unknown = null
        constructor(public text: string) {}
      },
    )
    db.tables.vocabulary_words = [learning('be', 'to exist')]
    renderPage(ListPage)
    await user.click(
      await screen.findByRole(
        'button',
        { name: /^be\s?#/ },
        { timeout: 15_000 },
      ),
    )
    await user.click(screen.getByRole('button', { name: 'Say “be”' }))
    expect(speak).toHaveBeenCalledWith(
      expect.objectContaining({
        text: 'be',
        lang: 'en-US',
        voice: { lang: 'en-US', name: 'US' },
      }),
    )

    // The app's own Thai, until the user writes theirs.
    expect(await screen.findByText('เป็น; อยู่; คือ')).toBeInTheDocument()
    await user.click(screen.getByRole('button', { name: 'Edit Thai meaning' }))
    const box = screen.getByRole('textbox', { name: 'Thai meaning' })
    await user.clear(box)
    await user.type(box, ' เป็น {Enter}')
    await waitFor(() => expect(savedRow('be')?.thai).toBe('เป็น'))
    expect(screen.getByText('เป็น')).toBeInTheDocument()
  })

  it('keeps the user’s note, even on a word not on a list yet', async () => {
    const user = userEvent.setup()
    renderPage(ListPage)
    await openExplore()
    await user.click(await screen.findByRole('button', { name: /^the\s?#/ }))
    await user.click(screen.getByRole('button', { name: 'Add a note' }))
    await user.type(
      screen.getByRole('textbox', { name: 'Your note' }),
      '  Said "thee" before a vowel.{Enter}Like "the apple".  ',
    )
    await user.click(screen.getByRole('button', { name: 'Save note' }))
    await waitFor(() =>
      expect(savedRow('the')).toMatchObject({
        status: 'unmarked',
        note: 'Said "thee" before a vowel.\nLike "the apple".',
      }),
    )
    // Still unsorted.
    expect(
      screen.getByRole('button', { name: /^Explore 2,809$/ }),
    ).toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: 'Edit your note' }))
    await user.clear(screen.getByRole('textbox', { name: 'Your note' }))
    await user.click(screen.getByRole('button', { name: 'Save note' }))
    await waitFor(() => expect(savedRow('the')?.note).toBeNull())
  })

  it('has no speak button where the browser cannot speak', async () => {
    vi.stubGlobal('speechSynthesis', undefined)
    Reflect.deleteProperty(window, 'speechSynthesis')
    db.tables.vocabulary_words = [learning('be', 'to exist')]
    renderPage(ListPage)
    await userEvent
      .setup()
      .click(
        await screen.findByRole(
          'button',
          { name: /^be\s?#/ },
          { timeout: 15_000 },
        ),
      )
    expect(screen.queryByRole('button', { name: /^Say/ })).toBeNull()
  })

  it('sorts five words at a time, and can undo a batch', async () => {
    const user = userEvent.setup()
    localStorage.setItem('vocabulary-explore-view', 'batches')
    db.tables.vocabulary_words = [
      learning('of', 'belonging to', { status: 'unmarked', note: 'mine' }),
    ]
    renderPage(ListPage)
    await openExplore()
    const first = wordList.slice(0, 5).map(([word]) => word)
    const batch = await screen.findAllByRole('button', { pressed: false })
    for (const word of first) {
      expect(
        screen.getByRole('button', { name: new RegExp(`^${word}\\s?#`) }),
      ).toBeInTheDocument()
    }
    expect(batch.length).toBeGreaterThan(0)

    // "be" is not known: tap it.
    await user.click(screen.getByRole('button', { name: /^be\s?#/ }))
    await user.click(
      screen.getByRole('button', { name: '4 known, 1 to learn' }),
    )
    await waitFor(() => {
      for (const word of first) {
        expect(savedRow(word)?.status).toBe(
          word === 'be' ? 'learning' : 'known',
        )
      }
    })
    expect(savedRow('of')?.note).toBe('mine')

    // The next five come up, starting with word 6.
    expect(
      await screen.findByRole('button', {
        name: new RegExp(`^${wordList[5][0]}\\s?#6`),
      }),
    ).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'I know all 5' })).toBeVisible()

    await user.click(screen.getByRole('button', { name: 'Undo' }))
    await waitFor(() => {
      expect(first.map((w) => [w, savedRow(w)?.status])).toEqual(
        first.map((w) => [w, 'unmarked']),
      )
    })
    expect(savedRow('of')).toMatchObject({ status: 'unmarked', note: 'mine' })
    expect(
      await screen.findByRole('button', { name: /^the\s?#1/ }),
    ).toBeInTheDocument()
    expect(localStorage.getItem('vocabulary-explore-view')).toBe('batches')

    // Any size from 1 to 25, kept for next time.
    await user.selectOptions(
      screen.getByRole('combobox', { name: 'Words per batch' }),
      '12',
    )
    expect(localStorage.getItem('vocabulary-batch-size')).toBe('12')
    expect(screen.getByRole('button', { name: 'I know all 12' })).toBeVisible()
    expect(
      screen.getAllByRole('option').map((option) => option.textContent),
    ).toHaveLength(25)
  })

  it('opens a meaning card from a batch, and keeps the tapped words', async () => {
    const user = userEvent.setup()
    localStorage.setItem('vocabulary-explore-view', 'batches')
    renderPage(ListPage)
    await openExplore()
    await user.click(await screen.findByRole('button', { name: /^be\s?#/ }))
    await user.click(screen.getByRole('button', { name: 'Meaning of the' }))
    const dialog = screen.getByRole('dialog')
    expect(
      screen.getByRole('button', { name: '4 known, 1 to learn' }),
    ).toBeInTheDocument()

    // Marked there, it leaves the batch; "be" is still to learn.
    await user.click(within(dialog).getByRole('button', { name: 'Known' }))
    await waitFor(() => expect(savedRow('the')?.status).toBe('known'))
    expect(screen.queryByRole('button', { name: 'Meaning of the' })).toBeNull()
    expect(screen.getByRole('button', { name: /^be\s?#/ })).toHaveAttribute(
      'aria-pressed',
      'true',
    )
  })

  it('saves a batch in one request, and brings it all back if that fails', async () => {
    const user = userEvent.setup()
    localStorage.setItem('vocabulary-explore-view', 'batches')
    const from = vi.spyOn(db, 'from')
    renderPage(ListPage)
    await openExplore()
    await screen.findByRole('button', { name: 'I know all 5' })
    from.mockClear()
    await user.click(screen.getByRole('button', { name: 'I know all 5' }))
    await waitFor(() => expect(db.tables.vocabulary_words).toHaveLength(5))
    expect(from).toHaveBeenCalledTimes(1)
    from.mockRestore()

    const next = new RegExp(`^${wordList[5][0]}\\s?#6`)
    await screen.findByRole('button', { name: next })
    db.failures.upsert = 'offline'
    await user.click(screen.getByRole('button', { name: 'I know all 5' }))
    expect(await screen.findByRole('alert')).toHaveTextContent("Couldn't save.")
    expect(screen.getByRole('button', { name: next })).toBeInTheDocument()
    expect(screen.queryByRole('button', { name: 'Undo' })).toBeNull()
  })

  it('says when no dictionary has the word', async () => {
    const user = userEvent.setup()
    renderPage(ListPage)
    await openExplore()
    await markGroup('the')
    await user.type(screen.getByRole('searchbox'), 'zzqqxx')
    await user.click(screen.getByRole('button', { name: /Look up/ }))
    expect(await screen.findByText(/No meaning found/)).toBeInTheDocument()
  })

  it('reads past the most rows of one response', async () => {
    db.maxRows = 2
    db.tables.vocabulary_words = ['the', 'be', 'and', 'of', 'to'].map((word) =>
      learning(word, 'm', { status: 'known' }),
    )
    renderPage(ListPage)
    expect(
      await screen.findByRole(
        'button',
        { name: /^Known 5$/ },
        { timeout: 15_000 },
      ),
    ).toBeInTheDocument()
  })
})

describe('Review', () => {
  const show = async () =>
    userEvent
      .setup()
      .click(
        await screen.findByRole(
          'button',
          { name: 'Show answer' },
          { timeout: 15_000 },
        ),
      )
  const rate = (name: RegExp) =>
    userEvent.setup().click(screen.getByRole('button', { name }))

  it('goes through the cards, bringing back the forgotten one', async () => {
    unsplash.searchPictures.mockResolvedValue([picture(1)])
    db.tables.vocabulary_words = [
      learning('run', 'to run fast', { due_at: '2026-01-01T00:00:00Z' }),
      learning('be', 'to exist', { note: 'Think of “to be”.' }),
    ]
    renderPage(ReviewPage)

    // The front must not give the word away.
    expect(
      await screen.findByText('to ____ fast', {}, { timeout: 15_000 }),
    ).toBeInTheDocument()
    expect(screen.queryByRole('heading', { name: 'run' })).toBeNull()
    expect(await screen.findByAltText('Hint for this word')).toBeInTheDocument()

    await show()
    expect(screen.getByRole('heading', { name: 'run' })).toBeInTheDocument()
    await rate(/^Again/)

    expect(await screen.findByText('to exist')).toBeInTheDocument()
    await show()
    expect(screen.getByText('Think of “to be”.')).toBeInTheDocument()
    await rate(/^Good 3 days/)

    expect(await screen.findByText('to ____ fast')).toBeInTheDocument()
    await show()
    await rate(/^Easy 7 days/)

    expect(await screen.findByText('All done')).toBeInTheDocument()
    expect(screen.getByText('3 answers, 1 to try again.')).toBeInTheDocument()
    await waitFor(() =>
      expect(savedRow('run')).toMatchObject({
        interval_days: 7,
        reviews: 2,
        image: { alt: 'Picture 1' },
      }),
    )
    expect(savedRow('be')).toMatchObject({ interval_days: 3, reviews: 1 })
    // Once for the word, not for each answer; "be" has no fitting picture.
    expect(unsplash.reportPictureUse).toHaveBeenCalledTimes(1)
    expect(savedRow('be')?.image).toBeNull()
  })

  it('works without pictures and says when an answer is not saved', async () => {
    unsplash.searchPictures.mockRejectedValue(new Error('limit'))
    db.failures.upsert = 'offline'
    db.tables.vocabulary_words = [learning('be', 'to exist')]
    renderPage(ReviewPage)
    await show()
    await rate(/^Good/)
    expect(await screen.findByRole('alert')).toHaveTextContent(
      "Couldn't save that answer.",
    )
  })

  it('suggests a rating from the typed word, and remembers typing', async () => {
    const user = userEvent.setup()
    db.tables.vocabulary_words = [
      learning('harvest', 'to harvest crops'),
      learning('river', 'a river is a large stream'),
      learning('be', 'to be alive'),
    ]
    renderPage(ReviewPage)
    await user.click(
      await screen.findByRole(
        'checkbox',
        { name: 'Type the word' },
        { timeout: 15_000 },
      ),
    )
    expect(localStorage.getItem('vocabulary-typing')).toBe('on')

    // Typed answer, and the rating it should suggest, by the card's meaning.
    const cases = [
      { front: 'to ____ crops', typed: 'Harvst', suggested: /^Hard/ },
      { front: 'a ____ is a large stream', typed: 'lake', suggested: /^Again/ },
      { front: 'to ____ alive', typed: ' be ', suggested: /^Good/ },
    ]
    for (const _ of cases) {
      const box = await screen.findByRole('textbox', { name: 'Type the word' })
      const front = screen.getByText(/____/).textContent
      const card = cases.find((c) => c.front === front)
      expect(card).toBeDefined()
      await user.type(box, `${card?.typed}{Enter}`)
      expect(
        screen.getByRole('button', { name: /\(suggested\)/ }),
      ).toHaveAccessibleName(expect.stringMatching(card?.suggested ?? ''))
      await rate(/^Good/)
    }
    expect(await screen.findByText('All done')).toBeInTheDocument()
  })

  it('practices every learning word without saving', async () => {
    const user = userEvent.setup()
    const words = [
      learning('run', 'to run fast', { due_at: '2099-01-01T00:00:00Z' }),
      learning('be', 'to exist', { due_at: '2099-01-01T00:00:00Z' }),
      learning('the', 'used to refer', { status: 'known' }),
    ]
    db.tables.vocabulary_words = words.map((row) => ({ ...row }))
    renderPage(PracticePage)
    const seen: string[] = []
    for (let i = 0; i < 3; i++) {
      await show()
      const word = String(screen.getByRole('heading', { level: 2 }).textContent)
      seen.push(word)
      expect(screen.queryByText(/days?$/)).toBeNull()
      // The first card is asked again at the end.
      await user.click(
        screen.getByRole('button', { name: i === 0 ? /^Again/ : /^Got it/ }),
      )
    }
    expect(seen[2]).toBe(seen[0])
    expect([...seen].sort()).toEqual([seen[0], 'be', 'run'].sort())
    expect(await screen.findByText('All done')).toBeInTheDocument()
    expect(screen.getByText('3 answers, 1 to try again.')).toBeInTheDocument()
    expect(db.tables.vocabulary_words).toEqual(words)
  })

  it('moves a word to Known once its wait reaches three weeks', async () => {
    const user = userEvent.setup()
    const due = { due_at: '2026-01-01T00:00:00Z', reviews: 3 }
    db.tables.vocabulary_words = [
      learning('run', 'to run fast', { ...due, interval_days: 10 }),
      learning('be', 'to be alive', { ...due, interval_days: 5 }),
    ]
    renderPage(ReviewPage)
    for (let i = 0; i < 2; i++) {
      await show()
      const word = String(screen.getByRole('heading', { level: 2 }).textContent)
      expect(screen.getByRole('progressbar')).toHaveAttribute(
        'aria-valuenow',
        word === 'run' ? '48' : '24',
      )
      // Good waits 25 days for "run", but 13 for "be".
      await user.click(
        screen.getByRole('button', {
          name: word === 'run' ? /^Good Known/ : /^Good 13 days/,
        }),
      )
      if (word === 'run') {
        expect(await screen.findByRole('status')).toHaveTextContent(
          'run moved to Known.',
        )
      }
    }
    expect(
      await screen.findByText('2 answers, 0 to try again, 1 moved to Known.'),
    ).toBeInTheDocument()
    await waitFor(() =>
      expect(savedRow('run')).toMatchObject({
        status: 'known',
        interval_days: 25,
        reviews: 4,
      }),
    )
    expect(savedRow('be')).toMatchObject({
      status: 'learning',
      interval_days: 13,
    })
  })

  it('shows how far each learning word is toward Known', async () => {
    db.tables.vocabulary_words = [
      learning('run', 'to run fast', { interval_days: 21 }),
      learning('be', 'to be alive', { interval_days: 0 }),
    ]
    renderPage(ListPage)
    expect(await markGroup('run')).toBeInTheDocument()
    expect(
      screen
        .getAllByRole('progressbar', { name: 'Toward Known' })
        .map((bar) => bar.getAttribute('aria-valuenow')),
    ).toEqual(['0', '100'])
  })

  it('puts a word off, and leaves it out unless it is included', async () => {
    const user = userEvent.setup()
    db.tables.vocabulary_words = [
      learning('run', 'to run fast', { interval_days: 5, reviews: 2 }),
      learning('be', 'to be alive'),
    ]
    renderPage(ListPage)
    const marks = within(await markGroup('run'))
    await user.click(marks.getByRole('button', { name: 'Later' }))
    await user.click(marks.getByRole('button', { name: /^Later:\s?Tap again/ }))

    expect(
      await screen.findByRole('heading', { name: '1 card to review' }),
    ).toBeInTheDocument()
    // Its history stays for when it is learned again.
    await waitFor(() =>
      expect(savedRow('run')).toMatchObject({
        status: 'later',
        interval_days: 5,
        reviews: 2,
      }),
    )
    await user.click(screen.getByRole('button', { name: /^Later 1$/ }))
    expect(await markGroup('run')).toBeInTheDocument()

    const include = screen.getByRole('checkbox', {
      name: 'Include Learn later (1)',
    })
    expect(include).not.toBeChecked()
    await user.click(include)
    expect(
      screen.getByRole('heading', { name: '2 cards to review' }),
    ).toBeInTheDocument()
    expect(localStorage.getItem('vocabulary-include-later')).toBe('on')
  })

  it('practices Learn later words only when they are included', async () => {
    db.tables.vocabulary_words = [
      learning('run', 'to run fast', { status: 'later' }),
    ]
    const page = renderPage(PracticePage)
    expect(
      await screen.findByText('Nothing to practice', {}, { timeout: 15_000 }),
    ).toBeInTheDocument()
    page.unmount()

    renderPage(() => <Review mode="practice" withLater />)
    expect(
      await screen.findByText('1 left', {}, { timeout: 15_000 }),
    ).toBeInTheDocument()
  })

  it('says when there is nothing to practice', async () => {
    renderPage(PracticePage)
    expect(
      await screen.findByText('Nothing to practice', {}, { timeout: 15_000 }),
    ).toBeInTheDocument()
  })

  it('says when there is nothing to review', async () => {
    renderPage(ReviewPage)
    expect(
      await screen.findByText('Nothing to review', {}, { timeout: 15_000 }),
    ).toBeInTheDocument()
  })
})
