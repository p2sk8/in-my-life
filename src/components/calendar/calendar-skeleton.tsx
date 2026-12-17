/** Stands in until the browser's date is known, at about the final size. */
export function CalendarSkeleton() {
  return (
    <div
      role="status"
      aria-label="Loading"
      className="mx-auto grid max-w-lg gap-4 px-4 py-6 md:py-8 lg:max-w-5xl lg:grid-cols-[3fr_2fr] lg:items-start"
    >
      <div className="skeleton h-96 rounded-2xl md:h-[32rem]" />
      <div className="skeleton h-40 rounded-2xl" />
    </div>
  )
}
