import { z } from 'zod'

import type { Todo } from '#/components/todos/types'
import {
  ADDS,
  CHANGES,
  MAX_ROWS,
  READS,
  ToolError,
  answer,
  idSchema,
} from '../tool'
import type { ToolContext } from '../tool'

const nameSchema = z.string().trim().min(1).max(500)

const show = ({ id, name, is_done, created_at }: Todo) => ({
  id,
  name,
  is_done,
  created_at,
})

export function addTodoTools({ server, db }: ToolContext) {
  server.registerTool(
    'list_todos',
    {
      title: 'List todos',
      description: 'Newest first. They have no due dates.',
      annotations: READS,
      inputSchema: z.object({
        show: z.enum(['open', 'done', 'all']).default('open'),
      }),
    },
    ({ show: which }) =>
      answer(async () => {
        let query = db.from('todos').select('*')
        if (which !== 'all') query = query.eq('is_done', which === 'done')
        const { data, error } = await query
          .order('created_at', { ascending: false })
          .limit(MAX_ROWS + 1)
        if (error) throw error
        return {
          todos: (data as Todo[]).slice(0, MAX_ROWS).map(show),
          has_more: data.length > MAX_ROWS,
        }
      }),
  )

  server.registerTool(
    'add_todo',
    {
      title: 'Add a todo',
      description: 'Adds one thing to do.',
      annotations: ADDS,
      inputSchema: z.object({ name: nameSchema }),
    },
    ({ name }) =>
      answer(async () => {
        const { data, error } = await db
          .from('todos')
          .insert({ name })
          .select('*')
          .single()
        if (error) throw error
        return { saved: show(data as Todo) }
      }),
  )

  server.registerTool(
    'update_todo',
    {
      title: 'Change a todo',
      description: 'Renames a todo, ticks it off, or opens it again.',
      annotations: CHANGES,
      inputSchema: z.object({
        id: idSchema,
        name: nameSchema.optional(),
        is_done: z.boolean().optional(),
      }),
    },
    ({ id, ...changes }) =>
      answer(async () => {
        if (Object.keys(changes).length === 0) {
          throw new ToolError('Give a new name, or is_done.')
        }
        const { error } = await db.from('todos').update(changes).eq('id', id)
        if (error) throw error
        const { data, error: readError } = await db
          .from('todos')
          .select('*')
          .eq('id', id)
          .maybeSingle()
        if (readError) throw readError
        if (!data) throw new ToolError(`There is no todo ${id}.`)
        return { saved: show(data as Todo) }
      }),
  )
}
