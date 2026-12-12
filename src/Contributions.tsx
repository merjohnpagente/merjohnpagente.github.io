import { useEffect, useRef, useState } from 'react'
import { useSnake } from './useSnake'
import { useCountUp, useInView } from './useInView'

type Day = { date: string; count: number; level: number }
type Year = { year: number; total: number; days: Day[] }
type Data = { updatedAt?: string; lastYear?: Omit<Year, 'year'>; years: Year[] }

// Year 0 stands for the rolling last 12 months.
const LAST_YEAR = 0

const PROFILE = 'https://github.com/merjohnpagente'

// Only the GitHub Pages build creates the data file, so other hosts (Vercel) read it from there.
const SOURCES = ['contributions.json', 'https://merjohnpagente.github.io/contributions.json']

async function fetchData(): Promise<Data> {
  for (const url of SOURCES) {
    try {
      const res = await fetch(url, { cache: 'no-cache' })
      if (!res.ok) continue
      const json: Data = await res.json()
      if (json.years?.length) return json
    } catch {
      // Try the next source.
    }
  }
  throw new Error('No contribution data')
}

const format = (date: string, options: Intl.DateTimeFormatOptions) =>
  new Date(`${date}T00:00:00Z`).toLocaleDateString('en-US', { ...options, timeZone: 'UTC' })

function streaks(days: Day[]) {
  let longest = 0
  let run = 0
  for (const day of days) {
    run = day.count ? run + 1 : 0
    longest = Math.max(longest, run)
  }
  // Today may still be empty, so it does not break the current streak.
  let i = days.length - 1
  if (i >= 0 && !days[i].count) i--
  let current = 0
  while (i >= 0 && days[i].count) {
    current++
    i--
  }
  return { current, longest }
}

function CountUp({ value, play, locale = false }: { value: number; play: boolean; locale?: boolean }) {
  const shown = useCountUp(value, play)
  return <>{locale ? shown.toLocaleString('en-US') : shown}</>
}

export default function Contributions() {
  const [panelRef, panelIn] = useInView<HTMLDivElement>(0.15)
  const [data, setData] = useState<Data | null>(null)
  const [failed, setFailed] = useState(false)
  const [selected, setSelected] = useState<number | null>(null)
  const scroller = useRef<HTMLDivElement>(null)

  // Reload the data when the visitor comes back to an open tab.
  useEffect(() => {
    const load = () =>
      fetchData()
        .then(setData)
        .catch(() => setFailed(true))
    const onVisible = () => {
      if (document.visibilityState === 'visible') void load()
    }
    void load()
    document.addEventListener('visibilitychange', onVisible)
    return () => document.removeEventListener('visibilitychange', onVisible)
  }, [])

  const periods: Year[] = data
    ? [...(data.lastYear ? [{ year: LAST_YEAR, ...data.lastYear }] : []), ...data.years]
    : []
  const view = periods.find((y) => y.year === selected) ?? periods[0]
  const isLatest = view !== undefined && (view.year === LAST_YEAR || view.year === data?.years[0].year)
  const period = view?.year === LAST_YEAR ? 'the last year' : String(view?.year)

  // Small screens start at the most recent weeks of the current year.
  useEffect(() => {
    const el = scroller.current
    if (el) el.scrollLeft = isLatest ? el.scrollWidth : 0
  }, [view?.year, isLatest])

  const offset = view?.days.length ? new Date(`${view.days[0].date}T00:00:00Z`).getUTCDay() : 0
  const weeks = view ? Math.ceil((view.days.length + offset) / 7) : 0

  const snake = useSnake(view?.days.map((d) => d.count) ?? [], offset, scroller)

  const months: { label: string; column: number }[] = []
  view?.days.forEach((day, i) => {
    if (day.date.endsWith('-01')) {
      months.push({ label: format(day.date, { month: 'short' }), column: Math.floor((i + offset) / 7) + 1 })
    }
  })

  return (
    <section className="info-section" id="github">
      <p className="eyebrow" data-reveal>GitHub</p>
      <h2 data-reveal>My contributions</h2>

      <div className={`gh-panel${panelIn ? ' is-in' : ''}`} ref={panelRef} data-reveal>
        {data && view ? (
          <>
            <div className="gh-years" role="group" aria-label="Year">
              {periods.map((y) => (
                <button key={y.year} type="button" aria-pressed={y.year === view.year} onClick={() => setSelected(y.year)}>
                  {y.year === LAST_YEAR ? 'Last year' : y.year}
                </button>
              ))}
            </div>

            <dl className="gh-summary">
              <div><dt>Contributions in {period}</dt><dd><CountUp key={view.year} value={view.total} play={panelIn} locale /></dd></div>
              {isLatest && (
                <div><dt>Current streak</dt><dd><CountUp key={view.year} value={streaks(view.days).current} play={panelIn} /><small> days</small></dd></div>
              )}
              <div><dt>Longest streak</dt><dd><CountUp key={view.year} value={streaks(view.days).longest} play={panelIn} /><small> days</small></dd></div>
            </dl>

            <div className="gh-scroll" ref={scroller} tabIndex={0} role="img"
              aria-label={`${view.total} GitHub contributions in ${period}`}>
              <div className="gh-chart" style={{ minWidth: weeks * 14 }}>
                <div className="gh-months" style={{ gridTemplateColumns: `repeat(${weeks}, 1fr)` }}>
                  {months.map((m) => (
                    <span key={m.column} style={{ gridColumnStart: m.column }}>{m.label}</span>
                  ))}
                </div>
                <div className="gh-grid" style={{ gridTemplateColumns: `repeat(${weeks}, 1fr)` }}>
                  {view.days.map((day, i) => (
                    <span key={day.date} className="gh-day"
                      data-level={snake.eaten.has(i + offset) ? 0 : day.level}
                      data-snake={snake.body.get(i + offset)}
                      style={{ '--col': Math.floor((i + offset) / 7), ...(i === 0 ? { gridRowStart: offset + 1 } : null) } as React.CSSProperties}
                      title={`${day.count} contribution${day.count === 1 ? '' : 's'} on ${format(day.date, { month: 'short', day: 'numeric', year: 'numeric' })}`} />
                  ))}
                </div>
              </div>
            </div>
          </>
        ) : (
          <p className="gh-note">{failed ? 'The activity chart is not available right now.' : 'Loading activity…'}</p>
        )}

        <div className="gh-foot">
          <a href={PROFILE} target="_blank" rel="noopener">View profile on GitHub ↗</a>
          {data?.updatedAt && (
            <span className="gh-note">
              Updated {new Date(data.updatedAt).toLocaleString('en-US', { month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' })}
            </span>
          )}
          {data && (
            <span className="gh-legend" aria-hidden="true">
              Less {[0, 1, 2, 3, 4].map((l) => <i key={l} className="gh-day" data-level={l} />)} More
            </span>
          )}
        </div>
      </div>
    </section>
  )
}
