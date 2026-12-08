// Writes public/contributions.json from the GitHub contribution calendar.
// Runs in the Pages workflow; the token never reaches the website.
import { writeFile } from 'node:fs/promises'

const token = process.env.GITHUB_TOKEN
const query = `query($login: String!) {
  user(login: $login) {
    contributionsCollection {
      contributionCalendar {
        totalContributions
        weeks { contributionDays { date contributionCount contributionLevel } }
      }
    }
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
  const calendar = json.data?.user?.contributionsCollection.contributionCalendar
  if (!calendar) throw new Error(JSON.stringify(json.errors ?? json))
  const data = {
    total: calendar.totalContributions,
    days: calendar.weeks.flatMap((week) =>
      week.contributionDays.map((d) => ({
        date: d.date,
        count: d.contributionCount,
        level: LEVELS.indexOf(d.contributionLevel),
      })),
    ),
  }
  await writeFile('public/contributions.json', JSON.stringify(data))
  console.log(`Saved ${data.total} contributions`)
} catch (error) {
  // Never block a deploy: the section falls back to a profile link.
  console.warn(`::warning::Contributions not fetched: ${error.message}`)
}
