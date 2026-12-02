// Opening hours — single source of truth. Matches Google.
// JS day indices: 0 = Sunday, 1 = Monday, ... 6 = Saturday.
export type DayHours = { open: number; close: number }

export const OPENING_HOURS: Record<number, DayHours> = {
  0: { open: 10, close: 22 }, // Sunday
  1: { open: 12, close: 21 }, // Monday
  2: { open: 10, close: 22 }, // Tuesday
  3: { open: 10, close: 22 }, // Wednesday
  4: { open: 10, close: 22 }, // Thursday
  5: { open: 13, close: 22 }, // Friday
  6: { open: 10, close: 22 }, // Saturday
}

function formatTime(hour: number, minute: number): string {
  return `${String(hour).padStart(2, '0')}:${String(minute).padStart(2, '0')}`
}

/**
 * 30-minute slots from opening time up to and including 30 minutes before closing.
 * Example: 10:00–22:00 → first slot 10:00, last slot 21:30.
 */
export function getSlotsForDate(date: Date): string[] {
  const day = date.getDay()
  const hours = OPENING_HOURS[day]
  if (!hours) return []
  const startMinutes = hours.open * 60
  const lastSlotMinutes = hours.close * 60 - 30
  const slots: string[] = []
  for (let m = startMinutes; m <= lastSlotMinutes; m += 30) {
    slots.push(formatTime(Math.floor(m / 60), m % 60))
  }
  return slots
}

/**
 * Server-safe variant: parses a yyyy-mm-dd string without TZ drift, then returns slots.
 */
export function getSlotsForDateString(dateStr: string): string[] {
  const parts = dateStr.split('-').map(Number)
  if (parts.length !== 3 || parts.some((n) => Number.isNaN(n))) return []
  const [y, m, d] = parts
  return getSlotsForDate(new Date(y, m - 1, d))
}
