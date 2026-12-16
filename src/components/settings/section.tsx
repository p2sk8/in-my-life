export function Section({
  title,
  children,
}: {
  title: string
  children: React.ReactNode
}) {
  return (
    <div className="card card-border bg-base-100">
      <div className="card-body">
        <h2 className="card-title text-base md:text-lg">{title}</h2>
        {children}
      </div>
    </div>
  )
}
