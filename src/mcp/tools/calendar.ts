import { z } from 'zod'

import {
  EVENT_COLORS,
  MAX_EVENT_DAYS,
  daysBetween,
  getMonthEvents,
} from '#/components/calendar/events'
import type { CalendarEvent, EventInput } from '#/components/calendar/events'
import {
  HOLIDAYS,
  SCOPE_LABELS,
  YEAR_NOTES,
} from '#/components/calendar/holidays'
import { COVERED_YEARS } from '#/components/calendar/month'
import type { CalendarTag } from '#/components/calendar/tags'
import { parseLocalDate } from '#/components/expenses/types'
import { fetchAll } from '#/lib/fetch-all'
import { insertTagged, updateTagged } from '#/lib/save-tagged'
import {
  ADDS,
  CHANGES,
  READS,
  ToolError,
  answer,
  checkRange,
  dateSchema,
  findTagIds,
  idSchema,
  tagNames,
} from '../tool'
import type { ToolContext } from '../tool'

type Row = Omit<CalendarEvent, 'tag_ids'> & {
  calendar_event_tags?: { tag_id: number }[] | null
}

const COLUMNS = '*, calendar_event_tags(tag_id)'

const timeSchema = z
  .string()
  .regex(/^([01]\d|2[0-3]):[0-5]\d$/)
  .describe('HH:MM, 24 hours, Thai time')

const fields = {
  title: z.string().trim().min(1).max(100),
  date: dateSchema.describe('First day, YYYY-MM-DD'),
  end_date: dateSchema
    .nullable()
    .describe('Last day of an event over several days, else null'),
  start_time: timeSchema.nullable().describe('HH:MM, or null for all day'),
  end_time: timeSchema.nullable().describe('HH:MM, or null'),
  note: z.string().trim().max(500),
  repeats_yearly: z.boolean(),
  color: z.enum(EVENT_COLORS),
  tags: z.array(z.string()).max(20).describe('Names from list_event_tags'),
}

const tagIdsOf = (row: Row) =>
  (row.calendar_event_tags ?? []).map((link) => link.tag_id)

const show = (row: Row, tags: CalendarTag[]) => ({
  id: row.id,
  title: row.title,
  date: row.date,
  end_date: row.end_date,
  start_time: row.start_time?.slice(0, 5) ?? null,
  end_time: row.end_time?.slice(0, 5) ?? null,
  note: row.note,
  repeats_yearly: row.repeats_yearly,
  color: row.color,
  tags: tagNames(tagIdsOf(row), tags),
})

/** The rules of the form in the app. */
function tidy(event: EventInput): EventInput {
  const end = event.end_date === event.date ? null : event.end_date
  const endTime = event.start_time ? event.end_time : null
  if (end && end < event.date) {
    throw new ToolError('The end date is before the start date.')
  }
  if (
    end &&
    daysBetween(parseLocalDate(event.date), parseLocalDate(end)) >
      MAX_EVENT_DAYS
  ) {
    throw new ToolError('An event can last a year at most.')
  }
  if (!end && event.start_time && endTime && endTime < event.start_time) {
    throw new ToolError('The end time is before the start time.')
  }
  return { ...event, end_date: end, end_time: endTime }
}

/** The first day of each month from one date to another. */
function monthsBetween(from: string, to: string): Date[] {
  const months: Date[] = []
  const last = parseLocalDate(to)
  const first = parseLocalDate(from)
  let month = new Date(first.getFullYear(), first.getMonth(), 1)
  while (month <= last) {
    months.push(month)
    month = new Date(month.getFullYear(), month.getMonth() + 1, 1)
  }
  return months
}

export function addCalendarTools({ server, db, today }: ToolContext) {
  async function getTags(): Promise<CalendarTag[]> {
    const { data, error } = await db
      .from('calendar_tags')
      .select('*')
      .order('name')
    if (error) throw error
    return data as CalendarTag[]
  }

  async function getOne(id: number): Promise<Row> {
    const { data, error } = await db
      .from('calendar_events')
      .select(COLUMNS)
      .eq('id', id)
      .maybeSingle()
    if (error) throw error
    if (!data) throw new ToolError(`There is no event ${id}.`)
    return data as Row
  }

  server.registerTool(
    'list_events',
    {
      title: 'List events and holidays',
      description:
        'The user’s events and Thai public holidays between two dates, at most a year apart. Without `to`, 30 days. `starts` and `ends` are the days of this occurrence, which differ from `date` for an event that repeats every year.',
      annotations: READS,
      inputSchema: z.object({
        from: dateSchema.default(today),
        to: dateSchema.optional(),
      }),
    },
    ({ from, to }) =>
      answer(async () => {
        const first = parseLocalDate(from)
        const until =
          to ??
          new Date(
            Date.UTC(
              first.getFullYear(),
              first.getMonth(),
              first.getDate() + 30,
            ),
          )
            .toISOString()
            .slice(0, 10)
        checkRange(from, until)
        if (daysBetween(first, parseLocalDate(until)) > 366) {
          throw new ToolError('Ask for a year at most.')
        }
        const [rows, tags] = await Promise.all([
          fetchAll<Row>((start, end) =>
            db
              .from('calendar_events')
              .select(COLUMNS, { count: 'exact' })
              .order('id')
              .range(start, end),
          ),
          getTags(),
        ])
        const byId = new Map(rows.map((row) => [row.id, row]))
        const events = rows.map((row) => ({ ...row, tag_ids: tagIdsOf(row) }))
        // An event over two months is found in both.
        const found = new Map(
          monthsBetween(from, until)
            .flatMap((month) => getMonthEvents(events, month))
            .filter(({ start, end }) => start <= until && end >= from)
            .map((run) => [`${run.event.id} ${run.start}`, run]),
        )
        const years = [
          ...new Set([from, until].map((date) => Number(date.slice(0, 4)))),
        ]
        return {
          from,
          to: until,
          events: [...found.values()].flatMap(({ start, end, event }) => {
            const row = byId.get(event.id)
            return row ? [{ starts: start, ends: end, ...show(row, tags) }] : []
          }),
          holidays: HOLIDAYS.filter(
            ({ date }) => date >= from && date <= until,
          ).map(({ date, name, thaiName, scope }) => ({
            date,
            name,
            thai_name: thaiName,
            who: SCOPE_LABELS[scope] ?? 'Government and banks',
          })),
          holiday_notes: years.flatMap((year) =>
            COVERED_YEARS.includes(year)
              ? ((YEAR_NOTES as Partial<typeof YEAR_NOTES>)[year] ?? [])
              : `The app has no holidays for ${year}.`,
          ),
        }
      }),
  )

  server.registerTool(
    'list_event_tags',
    {
      title: 'List event tags',
      description: 'The tags an event can have.',
      annotations: READS,
      inputSchema: z.object({}),
    },
    () => answer(async () => (await getTags()).map(({ name }) => name)),
  )

  server.registerTool(
    'add_event',
    {
      title: 'Add an event',
      description:
        'Adds an event to the calendar. The app sends no reminders. Public holidays are already there.',
      annotations: ADDS,
      inputSchema: z.object({
        title: fields.title,
        date: fields.date,
        end_date: fields.end_date.default(null),
        start_time: fields.start_time.default(null),
        end_time: fields.end_time.default(null),
        note: fields.note.default(''),
        repeats_yearly: fields.repeats_yearly.default(false),
        color: fields.color.default('primary'),
        tags: fields.tags.default([]),
      }),
    },
    ({ tags: names, ...values }) =>
      answer(async () => {
        // Before saving, as an agent cannot take back a half-saved one.
        const tags = await getTags()
        const event = tidy({ ...values, tag_ids: findTagIds(names, tags) })
        const id = await insertTagged(db, 'calendar_events', event)
        return { saved: show(await getOne(id), tags) }
      }),
  )

  server.registerTool(
    'update_event',
    {
      title: 'Change an event',
      description:
        'Changes only the fields given, on every occurrence of a repeating event. When moving an event over several days, give both `date` and `end_date`. `tags` replaces all of its tags.',
      annotations: CHANGES,
      inputSchema: z.object({
        id: idSchema,
        ...z.object(fields).partial().shape,
      }),
    },
    ({ id, tags: names, ...changes }) =>
      answer(async () => {
        const [row, tags] = await Promise.all([getOne(id), getTags()])
        const event = tidy({
          title: row.title,
          date: row.date,
          end_date: row.end_date,
          start_time: row.start_time?.slice(0, 5) ?? null,
          end_time: row.end_time?.slice(0, 5) ?? null,
          note: row.note,
          repeats_yearly: row.repeats_yearly,
          color: row.color,
          ...changes,
          tag_ids: names ? findTagIds(names, tags) : tagIdsOf(row),
        })
        await updateTagged(db, 'calendar_events', id, event)
        return { saved: show(await getOne(id), tags) }
      }),
  )
}
