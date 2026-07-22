import { createFileRoute, Link } from '@tanstack/react-router'

export const Route = createFileRoute('/')({
  component: Home,
})

const lyrics = [
  'There are places I\'ll remember',
  'All my life, though some have changed',
  'Some forever, not for better',
  'Some have gone and some remain',
  '',
  'All these places had their moments',
  'With lovers and friends, I still can recall',
  'Some are dead and some are living',
  'In my life, I\'ve loved them all',
  '',
  'But of all these friends and lovers',
  'There is no one compares with you',
  'And these memories lose their meaning',
  'When I think of love as something new',
  '',
  'Though I know I\'ll never lose affection',
  'For people and things that went before',
  'I know I\'ll often stop and think about them',
  'In my life, I\'ll love you more',
  '',
  'Though I know I\'ll never lose affection',
  'For people and things that went before',
  'I know I\'ll often stop and think about them',
  'In my life, I\'ll love you more',
  '',
  'In my life, I\'ll love you more',
]

function Home() {
  return (
    <div className="mx-auto max-w-lg px-4 py-8 md:py-12">
      <h1 className="text-center text-2xl md:text-3xl font-bold tracking-tight">In My Life</h1>
      <p className="mt-1 text-center text-xs text-base-content/50">The Beatles</p>

      <Link to="/expenses-tracker" className="card card-bordered card-compact bg-base-100 block mt-6 mb-8">
        <div className="card-body">
          <h2 className="card-title text-base">Expenses Tracker</h2>
          <p className="text-xs text-base-content/50">Track your monthly spending</p>
        </div>
      </Link>

      <div className="mt-8 md:mt-10 space-y-5 md:space-y-6">
        {lyrics.map((line, i) =>
          line === '' ? (
            <div key={i} className="h-3 md:h-4" />
          ) : (
            <p key={i} className="text-center text-sm md:text-base leading-relaxed text-base-content/80">
              {line}
            </p>
          ),
        )}
      </div>
    </div>
  )
}
