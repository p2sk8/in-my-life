import type { SupabaseClient } from '@supabase/supabase-js'
import type { CallToolResult, McpServer } from '@modelcontextprotocol/server'
import { z } from 'zod'

import { SavedUntaggedError } from '#/lib/save-tagged'

export interface ToolContext {
  server: McpServer
  db: SupabaseClient
  /** Today where the user lives, `YYYY-MM-DD`. */
  today: string
}

/** A problem the agent can act on, so it is told the message. */
export class ToolError extends Error {}

/** The server runs on UTC, a day behind Thailand until 7 in the morning. */
export const todayInBangkok = (now = new Date()) =>
  new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Bangkok' }).format(now)

/** The most rows one answer holds. */
export const MAX_ROWS = 100

export const READS = { readOnlyHint: true, openWorldHint: false }
export const ADDS = {
  readOnlyHint: false,
  destructiveHint: false,
  openWorldHint: false,
}
/** Marked destructive, as the old value is lost. */
export const CHANGES = {
  readOnlyHint: false,
  destructiveHint: true,
  idempotentHint: true,
  openWorldHint: false,
}

export const dateSchema = z.iso.date().describe('YYYY-MM-DD')
export const idSchema = z.number().int().positive()

/** What the agent is told; other errors keep their details to themselves. */
function describeError(error: unknown): string {
  if (error instanceof ToolError) return error.message
  if (error instanceof SavedUntaggedError) {
    return `It was saved with id ${error.id}, but without its tags. Do not add it again: set its tags by changing it.`
  }
  return 'Something went wrong in In My Life. If this was a change, check whether it was saved before trying again.'
}

/** Turns a tool's answer, or what went wrong, into what the agent reads. */
export async function answer(
  work: () => Promise<unknown>,
): Promise<CallToolResult> {
  try {
    return {
      content: [{ type: 'text', text: JSON.stringify(await work()) }],
    }
  } catch (error) {
    if (!(error instanceof ToolError)) console.error('Agent tool failed', error)
    return {
      isError: true,
      content: [{ type: 'text', text: describeError(error) }],
    }
  }
}

/** Finds tags by name, as agents and people know them, not by id. */
export function findTagIds(
  names: string[],
  tags: { id: number; name: string; user_id: string | null }[],
): number[] {
  const ids = names.map((name) => {
    const wanted = name.trim().toLowerCase()
    const matches = tags.filter((tag) => tag.name.toLowerCase() === wanted)
    // The user's own wins over one everybody has.
    const tag = matches.find(({ user_id }) => user_id !== null) ?? matches.at(0)
    if (!tag) {
      const known = tags.map((t) => t.name).join(', ')
      throw new ToolError(
        `There is no tag "${name}". Tags: ${known || 'none'}. New tags can only be made in the app.`,
      )
    }
    return tag.id
  })
  return [...new Set(ids)]
}

export const tagNames = (
  ids: number[],
  tags: { id: number; name: string }[],
): string[] =>
  ids.flatMap((id) => tags.find((tag) => tag.id === id)?.name ?? [])

export function checkRange(from: string, to: string) {
  if (to < from) throw new ToolError('`to` is before `from`.')
}
