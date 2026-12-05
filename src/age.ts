// Birthday: November 6, 2004. Counted on the Philippine calendar for every visitor.
const BIRTH = { year: 2004, month: 11, day: 6 }

export function getAge(now = new Date()) {
  const [year, month, day] = new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Manila' })
    .format(now)
    .split('-')
    .map(Number)
  const hadBirthday = month > BIRTH.month || (month === BIRTH.month && day >= BIRTH.day)
  return year - BIRTH.year - (hadBirthday ? 0 : 1)
}
