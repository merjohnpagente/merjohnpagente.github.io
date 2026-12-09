// Writes public/contributions.json from the GitHub contribution calendar.
// Runs in the Pages workflow; the token never reaches the website.
import { writeFile } from 'node:fs/promises'

const token = process.env.GITHUB_TOKEN
const FIRST_YEAR = 2023
const now = new Date()
const years = Array.from({ length: now.getUTCFullYear() - FIRST_YEAR + 1 }, (_, i) => now.getUTCFullYear() - i)

// One aliased collection per calendar year.
// "lastYear" has no range: it is the same rolling window the GitHub profile shows.
const query = `query($login: String!) {
  user(login: $login) {
    lastYear: contributionsCollection {
      contributionCalendar {
        totalContributions
        weeks { contributionDays { date contributionCount contributionLevel } }
      }
    }
    ${years
      .map((year) => {
        const to = year === now.getUTCFullYear() ? now.toISOString() : `${year}-12-31T23:59:59Z`
        return `y${year}: contributionsCollection(from: "${year}-01-01T00:00:00Z", to: "${to}") {
      contributionCalendar {
        totalContributions
        weeks { contributionDays { date contributionCount contributionLevel } }
      }
    }`
      })
      .join('\n')}
  }
}`
const LEVELS = ['NONE', 'FIRST_QUARTILE', 'SECOND_QUARTILE', 'THIRD_QUARTILE', 'FOURTH_QUARTILE']

try {
  if (!token) throw new Error('GITHUB_TOKEN is not set')
  const res = await fetch('https://api.github.com/graphql', {
    method: 'POST',
    headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({ query, variables: { login: 'merjohnpagente' } }),
  })
  const json = await res.json()
  const user = json.data?.user
  if (!user) throw new Error(JSON.stringify(json.errors ?? json))
  const toPeriod = ({ contributionCalendar: calendar }) => ({
    total: calendar.totalContributions,
    days: calendar.weeks.flatMap((week) =>
      week.contributionDays.map((d) => ({
        date: d.date,
        count: d.contributionCount,
        level: LEVELS.indexOf(d.contributionLevel),
      })),
    ),
  })
  const data = {
    updatedAt: now.toISOString(),
    lastYear: toPeriod(user.lastYear),
    years: years.map((year) => ({ year, ...toPeriod(user[`y${year}`]) })),
  }
  await writeFile('public/contributions.json', JSON.stringify(data))
  console.log(`last year: ${data.lastYear.total}, ` + data.years.map((y) => `${y.year}: ${y.total}`).join(', '))
} catch (error) {
  // Never block a deploy: the section falls back to a profile link.
  console.warn(`::warning::Contributions not fetched: ${error.message}`)
}
