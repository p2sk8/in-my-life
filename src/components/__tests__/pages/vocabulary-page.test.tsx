import { fireEvent, screen, waitFor, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import type { ComponentType, ReactNode } from 'react'
import type * as Router from '@tanstack/react-router'

import { Route as ListRoute } from '../../../routes/vocabulary-builder/index'
import { Route as ReviewRoute } from '../../../routes/vocabulary-builder/review'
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
const ReviewPage = ReviewRoute.options.component as ComponentType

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
  stubBrowserApis()
  db.reset()
  db.tables.vocabulary_words = []
  localStorage.clear()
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
    expect(await screen.findByText('1 card to review')).toBeInTheDocument()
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
    expect(screen.getByText(/You have sorted all of these/)).toBeInTheDocument()
    await user.click(screen.getByRole('button', { name: '101–300' }))
    expect(await markGroup(wordList[100][0])).toBeInTheDocument()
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
    expect(await screen.findByRole('alert')).toHaveTextContent(
      "Couldn't save that word.",
    )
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
    const user = userEvent.setup()
    unsplash.searchPictures.mockResolvedValue([picture(1)])
    renderPage(ListPage)
    await openExplore()
    await user.click(await screen.findByRole('button', { name: /^like\s?#/ }))
    expect(await screen.findByAltText('Picture 1')).toBeInTheDocument()
    expect(unsplash.searchPictures).toHaveBeenCalledExactlyOnceWith({
      data: 'thumbs up smiling person',
    })

    await user.click(screen.getByRole('button', { name: 'Close' }))
    await user.click(screen.getByRole('button', { name: /^the\s?#/ }))
    expect(
      await screen.findByRole('button', { name: 'Add a picture' }),
    ).toBeInTheDocument()
    expect(unsplash.searchPictures).toHaveBeenCalledTimes(1)
  })

  it('uses the links already saved instead of searching', async () => {
    const scene = 'thumbs up smiling person'
    const user = userEvent.setup()
    db.tables.word_pictures = [
      { id: 1, scene, source: 'unsplash', pictures: [picture(7)] },
      { id: 2, scene, source: 'wikimedia', pictures: [commonsPicture] },
      { id: 3, scene: 'other', source: 'unsplash', pictures: [picture(8)] },
    ]
    renderPage(ListPage)
    await openExplore()
    await user.click(await screen.findByRole('button', { name: /^like\s?#/ }))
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

  it('finds a second picture on Wikimedia and saves its link', async () => {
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
    await user.click(await screen.findByRole('button', { name: /^like\s?#/ }))
    expect(
      await screen.findByRole('link', { name: 'Wikimedia Commons' }),
    ).toBeInTheDocument()
    await waitFor(() =>
      expect(db.tables.word_pictures).toMatchObject([
        {
          scene: 'thumbs up smiling person',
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
      screen.getByRole('button', { name: /^Bible.*1,000 words$/ }),
    )
    const marks = within(await markGroup('priest'))
    expect(
      screen.getByRole('button', { name: /^Explore 1,000$/ }),
    ).toBeInTheDocument()
    expect(screen.getByRole('button', { name: '501–1000' })).toBeVisible()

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
  })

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
      learning('be', 'to exist'),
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

  it('says when there is nothing to review', async () => {
    renderPage(ReviewPage)
    expect(
      await screen.findByText('Nothing to review', {}, { timeout: 15_000 }),
    ).toBeInTheDocument()
  })
})
