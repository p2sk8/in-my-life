const PAGE_SIZE = 1000

interface Page {
  data: unknown[] | null
  error: Error | null
  count: number | null
}

/**
 * Supabase caps the rows of one response, so read page by page. The query needs
 * `count: 'exact'` and a unique order, so that no row moves between pages.
 */
export async function fetchAll<TRow>(
  readPage: (from: number, to: number) => PromiseLike<Page>,
): Promise<TRow[]> {
  const rows: TRow[] = []
  for (;;) {
    const { data, error, count } = await readPage(
      rows.length,
      rows.length + PAGE_SIZE - 1,
    )
    if (error) throw error
    rows.push(...((data ?? []) as TRow[]))
    if (!data?.length || rows.length >= (count ?? 0)) return rows
  }
}
