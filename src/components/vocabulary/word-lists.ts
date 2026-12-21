/** The lists of the New General Service List Project. */
export const WORD_LISTS = [
  {
    id: 'general',
    name: 'General',
    about: 'The most used words. Start here.',
    size: 2809,
  },
  {
    id: 'spoken',
    name: 'Spoken',
    about: 'Everyday conversation',
    size: 720,
  },
  {
    id: 'academic',
    name: 'Academic',
    about: 'Textbooks and university',
    size: 957,
  },
  { id: 'toeic', name: 'TOEIC', about: 'The TOEIC exam', size: 1250 },
  { id: 'business', name: 'Business', about: 'English at work', size: 1744 },
  {
    id: 'medical',
    name: 'Medical',
    about: 'Talking with patients, A to Z',
    size: 656,
    isAlphabetical: true,
  },
  { id: 'fitness', name: 'Fitness', about: 'Sport and exercise', size: 597 },
  { id: 'bible', name: 'Bible', about: 'Religious texts', size: 1000 },
  { id: 'children', name: 'Children', about: 'Children’s books', size: 874 },
  {
    id: 'reader',
    name: 'Graded reader',
    about: 'The general words and 2,242 more',
    size: 5050,
  },
] as const satisfies {
  id: string
  name: string
  about: string
  size: number
  /** Without ranks, so not split into groups. */
  isAlphabetical?: boolean
}[]

export type WordListId = (typeof WORD_LISTS)[number]['id']

const KEY = 'vocabulary-list'

export const savedListId = (): WordListId =>
  WORD_LISTS.find(({ id }) => id === localStorage.getItem(KEY))?.id ?? 'general'

export const saveListId = (id: WordListId) => localStorage.setItem(KEY, id)
