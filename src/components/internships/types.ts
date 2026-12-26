export const STAGES = [
  { value: 'save', label: 'To apply' },
  { value: 'applied', label: 'Applied' },
  { value: 'test', label: 'Test or interview' },
  { value: 'offer', label: 'Offer' },
  { value: 'closed', label: 'Closed' },
] as const

export const SECTIONS = [
  { value: 'cedt', label: 'CEDT internship' },
  { value: 'self', label: 'Applied myself' },
] as const

/** The most stars; none means no priority. The SQL has the same limit. */
export const MAX_PRIORITY = 3

export type Stage = (typeof STAGES)[number]['value']
export type Section = (typeof SECTIONS)[number]['value']

/** What the user fills in. An empty text or a null date was left out. */
export interface ApplicationInput {
  company: string
  role: string
  section: Section
  stage: Stage
  /** Stars, from 0 to `MAX_PRIORITY`. */
  priority: number
  /** `YYYY-MM-DD`, as is `due_on`. */
  applied_on: string | null
  next_step: string
  due_on: string | null
  via: string
  link: string
  note: string
}

export interface Application extends ApplicationInput {
  id: number
}

export const stageLabel = (stage: Stage) =>
  STAGES.find(({ value }) => value === stage)?.label ?? stage
