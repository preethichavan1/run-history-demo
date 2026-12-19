// Fake data for the demo. In the real app this would come from an API.

export type RunStatus = 'pass' | 'fail'

export type Run = {
  id: string
  date: string // the day of the run, like "2026-12-01"
  time: string // the time of the run, like "09:30"
  status: RunStatus
  durationSeconds: number
}

export type DaySummary = {
  date: string
  pass: number
  fail: number
}

// A tiny random number generator with a fixed seed, so the fake data
// is the same every time you reload the page.
function makeRandom(seed: number) {
  return function random() {
    seed = (seed * 9301 + 49297) % 233280
    return seed / 233280
  }
}

// Make 14 days of runs, from 2026-12-01 to 2026-12-14.
function makeRuns(): Run[] {
  const random = makeRandom(42)
  const runs: Run[] = []

  for (let day = 1; day <= 14; day++) {
    const date = `2026-12-${String(day).padStart(2, '0')}`
    const runsToday = 4 + Math.floor(random() * 6) // 4 to 9 runs a day

    for (let i = 0; i < runsToday; i++) {
      const hour = String(6 + i * 2).padStart(2, '0')
      runs.push({
        id: `${date}-${i + 1}`,
        date,
        time: `${hour}:00`,
        status: random() < 0.8 ? 'pass' : 'fail', // about 80% pass
        durationSeconds: 20 + Math.floor(random() * 100),
      })
    }
  }

  return runs
}

export const runs: Run[] = makeRuns()

// Count the passes and fails for each day. The chart draws one bar per day.
export function summarizeByDay(allRuns: Run[]): DaySummary[] {
  const byDate: Record<string, DaySummary> = {}

  for (const run of allRuns) {
    if (!byDate[run.date]) {
      byDate[run.date] = { date: run.date, pass: 0, fail: 0 }
    }
    byDate[run.date][run.status] += 1
  }

  return Object.values(byDate).sort((a, b) => a.date.localeCompare(b.date))
}
