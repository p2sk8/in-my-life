type Row = Record<string, unknown> & { id: number }

/** In-memory stand-in for the Supabase query builder calls made in src/queries. */
export function createFakeSupabase() {
  const tables: Record<string, Row[]> = {}
  const failures: Record<string, string> = {}
  let nextId = 100

  const result = (action: string, run: () => Row[] | null) =>
    Promise.resolve(
      action in failures
        ? { data: null, error: new Error(failures[action]) }
        : { data: run(), error: null },
    )

  return {
    tables,
    failures,
    reset() {
      for (const key of Object.keys(tables)) delete tables[key]
      for (const key of Object.keys(failures)) delete failures[key]
    },
    from(table: string) {
      const rows = () => (tables[table] ??= [])
      return {
        select() {
          const query = {
            order: () => query,
            then: <T>(
              resolve: (value: {
                data: Row[] | null
                error: Error | null
              }) => T,
            ) => result('select', () => [...rows()]).then(resolve),
          }
          return query
        },
        insert(values: Record<string, unknown> | Record<string, unknown>[]) {
          let inserted: Row | undefined
          const done = () =>
            result('insert', () => {
              for (const value of [values].flat()) {
                inserted = {
                  id: nextId++,
                  is_done: false,
                  created_at: '',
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
          eq: (_column: string, id: number) =>
            result('update', () => {
              tables[table] = rows().map((r) =>
                r.id === id ? { ...r, ...values } : r,
              )
              return null
            }),
        }),
        delete: () => ({
          eq: (_column: string, id: number) =>
            result('delete', () => {
              tables[table] = rows().filter((r) => r.id !== id)
              return null
            }),
        }),
      }
    },
  }
}
