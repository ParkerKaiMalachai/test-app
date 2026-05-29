import { RESTAURANT_TZ } from "@/mocks/schedulerMock"

export function formatDate(date: string) {
    const [year, month, day] = date.split('-').map(Number)
    if (!year || !month) return
    const d = new Date(year, month - 1, day)
    return new Intl.DateTimeFormat('ru-RU', {
        day: 'numeric',
        month: 'long',
    }).format(d)
}

export function formatDayName(date: string) {
    const today = new Intl.DateTimeFormat('en-CA', { timeZone: RESTAURANT_TZ }).format(new Date())
    const [y1, m1, d1] = today.split('-').map(Number)
    const [y2, m2, d2] = date.split('-').map(Number)
    const diffDays = Math.round(
        (Date.UTC(y2!, m2! - 1, d2!) - Date.UTC(y1!, m1! - 1, d1!)) / 86_400_000,
    )
    if (diffDays === 0) return 'сегодня'
    if (diffDays === 1) return 'завтра'
    const d = new Date(y2!, m2! - 1, d2!)
    return new Intl.DateTimeFormat('ru-RU', { weekday: 'long' }).format(d)
}

export function parseTime(time: string) {
    const [hour, minutes] = time.split(':').map(Number)
    if (Number.isNaN(hour) || typeof hour === 'undefined' || Number.isNaN(minutes)) return
    return hour * 60 + (minutes ?? 0)
}

export function formatTime(totalMinutes: number) {
    const hour = Math.floor(totalMinutes / 60)
    const minutes = totalMinutes % 60
    return `${String(hour).padStart(2, '0')}:${String(minutes).padStart(2, '0')}`
}

export function truncateText(text: string, maxLength: number): string {
    if (text.length <= maxLength) return text
    if (maxLength <= 3) return '.'.repeat(maxLength)
    return `${text.slice(0, maxLength - 3)}...`
}