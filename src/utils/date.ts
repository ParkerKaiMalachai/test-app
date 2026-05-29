import { RESTAURANT_TZ } from "@/mocks/schedulerMock";

export function getCurrentTime(timeZone = RESTAURANT_TZ): string {
    return new Intl.DateTimeFormat('en-GB', {
        timeZone,
        hour: '2-digit',
        minute: '2-digit',
        hour12: false,
    }).format(new Date())
}

export function getCurrentDay(timeZone = RESTAURANT_TZ): string {
    return new Intl.DateTimeFormat('en-CA', { timeZone }).format(new Date())
}

const timeFormatter = new Intl.DateTimeFormat('en-GB', {
    timeZone: RESTAURANT_TZ,
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
})

export function formatTimeFromIso(iso: string, timeZone = RESTAURANT_TZ): string {
    const formatter =
        timeZone === RESTAURANT_TZ
            ? timeFormatter
            : new Intl.DateTimeFormat('en-GB', {
                timeZone,
                hour: '2-digit',
                minute: '2-digit',
                hour12: false,
            })
    return formatter.format(new Date(iso))
}

export function formatTimeRange(
    startIso: string,
    endIso: string,
    timeZone = RESTAURANT_TZ,
): string {
    return `${formatTimeFromIso(startIso, timeZone)}-${formatTimeFromIso(endIso, timeZone)}`
}

export function isoToMinutes(iso: string, timeZone = RESTAURANT_TZ): number | null {
    const date = new Date(iso)
    if (Number.isNaN(date.getTime())) return null
    const hhmm = formatTimeFromIso(iso, timeZone)
    const [h, m] = hhmm.split(':').map(Number)
    if (Number.isNaN(h) || Number.isNaN(m) || typeof h === 'undefined' || typeof m === 'undefined') return null
    return h * 60 + m
}