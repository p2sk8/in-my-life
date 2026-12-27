type Row = Record<string, unknown> & { id: number }

/** In-memory stand-in for the Supabase query builder calls made in src/queries. */
export function createFakeSupabase() {
  const tables: Record<string, Row[]> = {}
  const failures: Record<string, string> = {}
  let nextId = 100

  const result = (action: string, run: () => Row[] | null) =>
    Promise.resolve(
      action in failures
        ? {
            data: null,
            error: Object.assign(new Error(failures[action]), {
              code: db.errorCode,
            }),
          }
        : { data: run(), error: null },
    )

  const db = {
    /** The most rows one ranged response holds, like Supabase's own cap. */
    maxRows: 1000,
    tables,
    /** By action, or by action and table: `insert expense_tags`. */
    failures,
    /** The code of those errors, such as that of a missing table. */
    errorCode: '',
    /** By name: the answers of database functions. */
    functions: {} as Record<
      string,
      (args?: Record<string, unknown>) => unknown
    >,
    /** By table: columns the database fills in on a new row. */
    defaults: {} as Record<string, Record<string, unknown>>,
    /** As for agents: deleting removes nothing, without an error. */
    refusesDeletes: false,
    reset() {
      db.maxRows = 1000
      db.refusesDeletes = false
      db.errorCode = ''
      db.defaults = {}
      db.functions = {}
      for (const key of Object.keys(tables)) delete tables[key]
      for (const key of Object.keys(failures)) delete failures[key]
    },
    /** A function that no test has set up is missing, as in Supabase. */
    rpc(name: string, args?: Record<string, unknown>) {
      const failure = failures[`rpc ${name}`]
      const code = failure ? db.errorCode : 'PGRST202'
      return Promise.resolve(
        failure || !(name in db.functions)
          ? {
              data: null,
              error: Object.assign(new Error(failure || 'missing'), { code }),
            }
          : { data: db.functions[name](args), error: null },
      )
    },
    from(table: string) {
      const rows = () => (tables[table] ??= [])
      const only = (action: string) =>
        `${action} ${table}` in failures ? `${action} ${table}` : action
      return {
        select(columns = '*') {
          // Embedded link rows, as in `*, calendar_event_tags(tag_id)`.
          const link = /(\w+)\(tag_id\)/.exec(columns)?.[1]
          const embed = (row: Row) =>
            link && link in tables
              ? {
                  ...row,
                  [link]: tables[link].filter(
                    (l) => l.event_id === row.id || l.expense_id === row.id,
                  ),
                }
              : row
          let page: [number, number] | null = null
          let matches = (_row: Row) => true
          const where = (test: (row: Row) => boolean) => {
            const before = matches
            matches = (row) => before(row) && test(row)
            return query
          }
          const query = {
            eq: (column: string, value: unknown) =>
              where((row) => row[column] === value),
            maybeSingle: () =>
              result('select', () => rows().filter(matches).map(embed)).then(
                ({ data, error }) => ({ data: data?.at(0) ?? null, error }),
              ),
            gte: (column: string, value: string) =>
              where((row) => String(row[column]) >= value),
            lte: (column: string, value: string) =>
              where((row) => String(row[column]) <= value),
            /** Only for `%text%`, with its special letters escaped. */
            ilike: (column: string, pattern: string) => {
              const text = pattern.slice(1, -1).replace(/\\(.)/g, '$1')
              return where((row) =>
                String(row[column]).toLowerCase().includes(text.toLowerCase()),
              )
            },
            limit: (count: number) => query.range(0, count - 1),
            order: () => query,
            range: (from: number, to: number) => {
              page = [from, Math.min(to, from + db.maxRows - 1)]
              return query
            },
            then: <T>(
              resolve: (value: {
                data: Row[] | null
                error: Error | null
                count: number
              }) => T,
            ) =>
              result(only('select'), () => {
                const all = rows().filter(matches).map(embed)
                return page ? all.slice(page[0], page[1] + 1) : all
              })
                .then((r) => ({ ...r, count: rows().length }))
                .then(resolve),
          }
          return query
        },
        insert(values: Record<string, unknown> | Record<string, unknown>[]) {
          let inserted: Row | undefined
          const done = () =>
            result(only('insert'), () => {
              for (const value of [values].flat()) {
                inserted = {
                  id: nextId++,
                  is_done: false,
                  created_at: '',
                  user_id: '1',
                  ...db.defaults[table],
                  ...value,
                }
                rows().push(inserted)
              }
              return null
            })
          return {
            select: () => ({
              single: () =>
                done().then(({ error }) => ({ data: inserted ?? null, error })),
            }),
            then: <T>(
              resolve: (value: Awaited<ReturnType<typeof done>>) => T,
            ) => done().then(resolve),
          }
        },
        update: (values: Record<string, unknown>) => ({
          eq: (column: string, value: unknown) =>
            result(only('update'), () => {
              tables[table] = rows().map((r) =>
                r[column] === value ? { ...r, ...values } : r,
              )
              return null
            }),
        }),
        upsert(
          values: Record<string, unknown> | Record<string, unknown>[],
          options: { onConflict?: string } = {},
        ) {
          return result('upsert', () => {
            // Everything belongs to one user here.
            const keys = options.onConflict
              ?.split(',')
              .filter((key) => key !== 'user_id')
            for (const value of [values].flat()) {
              const match = keys
                ? rows().find((r) => keys.every((k) => r[k] === value[k]))
                : undefined
              if (match) {
                Object.assign(match, value)
                continue
              }
              const exists = rows().some((r) =>
                Object.entries(value).every(([k, v]) => r[k] === v),
              )
              if (!exists) rows().push({ id: nextId++, ...value })
            }
            return null
          })
        },
        delete: () => ({
          eq(column: string, value: unknown) {
            const remove = (keep: number[] = []) => {
              const before = rows().length
              return result('delete', () => {
                if (db.refusesDeletes) return null
                tables[table] = rows().filter(
                  (r) =>
                    r[column] !== value || keep.includes(r.tag_id as number),
                )
                return null
              }).then((r) => ({ ...r, count: before - rows().length }))
            }
            return {
              not: (_column: string, _operator: string, list: string) =>
                remove(list.slice(1, -1).split(',').map(Number)),
              then: <T>(
                resolve: (value: Awaited<ReturnType<typeof remove>>) => T,
              ) => remove().then(resolve),
            }
          },
        }),
      }
    },
  }
  return db
}
