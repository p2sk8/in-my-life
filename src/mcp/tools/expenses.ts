import { z } from 'zod'

import {
  ALL_CATEGORIES,
  computeCategoryBreakdown,
} from '#/components/expenses/types'
import type {
  Expense,
  Tag,
  TransactionInput,
} from '#/components/expenses/types'
import { fetchAll } from '#/lib/fetch-all'
import { insertTagged, updateTagged } from '#/lib/save-tagged'
import {
  ADDS,
  CHANGES,
  MAX_ROWS,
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

type Row = Omit<Expense, 'tag_ids'> & {
  expense_tags?: { tag_id: number }[] | null
}

const COLUMNS =
  'id, date, type, amount, description, category, expense_tags(tag_id)'

const typeSchema = z.enum(['income', 'expense'])
const fields = {
  amount: z
    .number()
    .positive()
    .max(1_000_000_000)
    .multipleOf(0.01)
    .describe('Thai baht, always positive'),
  type: typeSchema,
  description: z.string().trim().min(1).max(200),
  category: z.enum(ALL_CATEGORIES),
  date: dateSchema,
  tags: z.array(z.string()).max(20).describe('Names from list_expense_tags'),
}

const tagIdsOf = (row: Row) => (row.expense_tags ?? []).map((l) => l.tag_id)

const show = (row: Row, tags: Tag[]) => ({
  id: row.id,
  date: row.date,
  type: row.type,
  amount: Number(row.amount),
  description: row.description,
  category: row.category,
  tags: tagNames(tagIdsOf(row), tags),
})

/** `%` and `_` stand for other letters in a search, so take them literally. */
const literal = (text: string) => text.replace(/[\\%_]/g, '\\$&')

export function addExpenseTools({ server, db, today }: ToolContext) {
  async function getTags(): Promise<Tag[]> {
    const { data, error } = await db.from('tags').select('*').order('name')
    if (error) throw error
    return data as Tag[]
  }

  async function getOne(id: number): Promise<Row> {
    const { data, error } = await db
      .from('expenses')
      .select(COLUMNS)
      .eq('id', id)
      .maybeSingle()
    if (error) throw error
    if (!data) throw new ToolError(`There is no transaction ${id}.`)
    return data as unknown as Row
  }

  server.registerTool(
    'list_transactions',
    {
      title: 'List transactions',
      description:
        'Income and spending, newest first. For totals use spending_summary instead of adding these up.',
      annotations: READS,
      inputSchema: z.object({
        from: dateSchema.optional(),
        to: dateSchema.optional(),
        type: typeSchema.optional(),
        category: fields.category.optional(),
        search: z
          .string()
          .trim()
          .min(1)
          .max(100)
          .optional()
          .describe('Part of the description'),
        limit: z.number().int().min(1).max(MAX_ROWS).default(50),
      }),
    },
    ({ from, to, type, category, search, limit }) =>
      answer(async () => {
        if (from && to) checkRange(from, to)
        let query = db.from('expenses').select(COLUMNS)
        if (from) query = query.gte('date', from)
        if (to) query = query.lte('date', to)
        if (type) query = query.eq('type', type)
        if (category) query = query.eq('category', category)
        if (search) query = query.ilike('description', `%${literal(search)}%`)
        const [{ data, error }, tags] = await Promise.all([
          query
            .order('date', { ascending: false })
            .order('id', { ascending: false })
            // One more, to know whether there are more.
            .limit(limit + 1),
          getTags(),
        ])
        if (error) throw error
        const rows = data as unknown as Row[]
        return {
          transactions: rows.slice(0, limit).map((row) => show(row, tags)),
          has_more: rows.length > limit,
        }
      }),
  )

  server.registerTool(
    'spending_summary',
    {
      title: 'Summarize spending',
      description:
        'Total income, spending and what is left between two dates, and how much went to each category. In Thai baht. Without dates, the current month.',
      annotations: READS,
      inputSchema: z.object({
        from: dateSchema.optional(),
        to: dateSchema.optional(),
      }),
    },
    ({ from = `${today.slice(0, 7)}-01`, to }) =>
      answer(async () => {
        const [year, month] = from.split('-').map(Number)
        // The last day of the month `from` is in.
        const until =
          to ?? new Date(Date.UTC(year, month, 0)).toISOString().slice(0, 10)
        checkRange(from, until)
        const rows = await fetchAll<Expense>((first, last) =>
          db
            .from('expenses')
            .select('id, type, amount, category', { count: 'exact' })
            .gte('date', from)
            .lte('date', until)
            .order('id')
            .range(first, last),
        )
        const round = (value: number) => Math.round(value * 100) / 100
        const side = (type: 'income' | 'expense') => {
          const items = computeCategoryBreakdown(rows, type)
          return {
            total: round(items.reduce((sum, item) => sum + item.amount, 0)),
            categories: items.map(({ category, amount, percentage }) => ({
              category,
              amount: round(amount),
              percent: Math.round(percentage),
            })),
          }
        }
        const income = side('income')
        const spending = side('expense')
        return {
          from,
          to: until,
          transactions: rows.length,
          left: round(income.total - spending.total),
          income,
          spending,
        }
      }),
  )

  server.registerTool(
    'list_expense_tags',
    {
      title: 'List expense tags',
      description: 'The tags a transaction can have.',
      annotations: READS,
      inputSchema: z.object({}),
    },
    () => answer(async () => (await getTags()).map(({ name }) => name)),
  )

  server.registerTool(
    'add_transaction',
    {
      title: 'Add a transaction',
      description:
        'Saves one income or expense. Salary, Freelance, Investment, Gift and Refund are for income; the others for spending. Check list_transactions first if it may already be there.',
      annotations: ADDS,
      inputSchema: z.object({
        ...fields,
        category: fields.category.default('Other'),
        date: dateSchema.default(today),
        tags: fields.tags.default([]),
      }),
    },
    ({ tags: names, ...values }) =>
      answer(async () => {
        // Before saving, as an agent cannot take back a half-saved one.
        const tags = await getTags()
        const input: TransactionInput = {
          ...values,
          tag_ids: findTagIds(names, tags),
        }
        const id = await insertTagged(db, 'expenses', input)
        return { saved: show(await getOne(id), tags) }
      }),
  )

  server.registerTool(
    'update_transaction',
    {
      title: 'Change a transaction',
      description:
        'Changes only the fields given. `tags` replaces all of its tags.',
      annotations: CHANGES,
      inputSchema: z.object({
        id: idSchema,
        ...z.object(fields).partial().shape,
      }),
    },
    ({ id, tags: names, ...changes }) =>
      answer(async () => {
        const [row, tags] = await Promise.all([getOne(id), getTags()])
        const input: TransactionInput = {
          amount: Number(row.amount),
          type: row.type,
          description: row.description,
          category: row.category,
          date: row.date,
          ...changes,
          tag_ids: names ? findTagIds(names, tags) : tagIdsOf(row),
        }
        // Income is never taken from a pocket.
        if (row.type === 'expense' && input.type === 'income') {
          input.pocket_id = null
        }
        await updateTagged(db, 'expenses', id, input)
        return { saved: show(await getOne(id), tags) }
      }),
  )
}
