<template>
    <div class="flex flex-col app-container">
        <div class="max-md:overflow-x-auto max-md:overflow-y-visible md:overflow-visible">
            <div class="min-w-max">
                <div class="flex items-center mx-7">
                    <SchedulerColumnHeader v-for="table in schedulerStore.filteredTables" :key="table.id"
                        :table-zone="table.zone" :table-capacity="table.capacity" :table-number="table.number" />
                </div>
                <div class="relative flex items-start justify-start">
                    <div class="flex flex-col items-start justify-between">
                        <SchedulerRowHeader v-for="time in timeSlots" :key="time" :time="time" />
                    </div>
                    <div class="relative">
                        <SchedulerGrid :cols="schedulerStore.filteredTables.length" :rows="timeSlots?.length ?? 0"
                            :tables="schedulerStore.filteredTables" />
                        <div v-if="nowLineTop != null"
                            class="pointer-events-none absolute left-0 right-0 z-10 border-t border-reservation-border-bg"
                            :style="{ top: `${nowLineTop}px` }" />
                        <div v-for="column in tableColumns" :key="column.tableId" class="absolute top-0"
                            :style="{ left: `${column.leftPx}px` }">
                            <OrderCard v-for="card in column.cards" :key="card.id" :style="card.style"
                                :order="card.order" :reservation-number="card.reservationNumber"
                                :is-collapsed="card.isCollapsed" :reservation-visible="card.reservationVisible" />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>

<script setup lang="ts">
import { useSchedulerStore } from '@/stores/scheduler';
import SchedulerColumnHeader from './SchedulerColumnHeader.vue';
import { formatTime, parseTime } from '@/utils/formatting';
import { computed, onMounted, onUnmounted, ref } from 'vue';
import SchedulerRowHeader from './SchedulerRowHeader.vue';
import SchedulerGrid from './SchedulerGrid.vue';
import { getCurrentDay, getCurrentTime, isoToMinutes } from '@/utils/date';
import OrderCard from '../order/OrderCard.vue';
import type { Order, Reservation } from '@/types/scheduler';

type LayoutData = {
    top: number
    height: number
    order: number
    ordersCount: number
    overlapOffset: number
}

const now = ref(Date.now())
let timer: ReturnType<typeof setInterval> | undefined
const schedulerStore = useSchedulerStore()

const timeSlots = computed(() => {
    const r = schedulerStore.scheduleData?.restaurant
    if (!r) return []
    return buildTimeSlots(r.opening_time, '23:30')
})

const tableColumns = computed(() => {
    return schedulerStore.filteredTables.map((table, tableIndex) => {
        const items = [...table.orders, ...table.reservations]
        const layout = calcTableLayout(items)
        const reservationVisible = calcReservationVisible(items)

        const cards = items
            .map((order, i) => {
                const data = layout.get(order.id)
                const style = data ? getCardStyle(order, layout) : null
                if (!style || !data) return null

                return {
                    id: order.id,
                    order,
                    style,
                    reservationNumber: 'name_for_reservation' in order ? i + 1 : null,
                    isCollapsed: data.ordersCount > 1 || data.overlapOffset > 0,
                    reservationVisible: reservationVisible.get(order.id) ?? null,
                }
            })
            .filter((card): card is NonNullable<typeof card> => card != null)

        return {
            tableId: table.id,
            leftPx: tableIndex * 80,
            cards,
        }
    })
})

const currentTime = computed(() => {
    void now.value
    return getCurrentTime()
})

const nowLineTop = computed(() => {
    const slots = timeSlots.value
    if (!slots || !slots.length) return null

    const startMin = parseTime(slots[0] ?? '')
    const nowMin = parseTime(currentTime.value)
    const endMin = parseTime(slots[slots.length - 1]!)

    if (startMin == null || nowMin == null || endMin == null) return null

    if (schedulerStore.selectedDay !== getCurrentDay()) return null

    if (nowMin < startMin || nowMin > endMin + 30) return null

    const minutesFromStart = nowMin - startMin

    return (minutesFromStart / 30) * 40
})

function buildTimeSlots(start: string, end: string, stepMinutes = 30) {
    const slots: string[] = []
    let cur = parseTime(start)
    const endMin = parseTime(end)

    if (!cur || !endMin) return

    while (cur <= endMin) {
        slots.push(formatTime(cur))
        cur += stepMinutes
    }

    return slots
}

function getStartEnd(item: Order | Reservation): { start: number; end: number } | null {
    const startIso = 'start_time' in item
        ? item.start_time
        : item.seating_time

    const start = isoToMinutes(startIso)
    const end = isoToMinutes(item.end_time)

    if (start == null || end == null) return null

    return { start, end }
}

function calcTableLayout(items: (Order | Reservation)[]) {
    const layout = new Map<string | number, LayoutData>()

    const withTimes = items
        .map((item) => {
            const times = getStartEnd(item)

            if (!times) return null
            return {
                item,
                start: times.start,
                end: times.end,
            }
        })
        .filter(Boolean)
        .sort((a, b) => a!.start - b!.start) as {
            item: Order | Reservation
            start: number
            end: number
        }[]

    const groups: typeof withTimes[] = []

    let currentGroup: typeof withTimes = []

    for (const current of withTimes) {
        const last = currentGroup[currentGroup.length - 1]

        if (!last) {
            currentGroup.push(current)
            continue
        }

        const gap = current.start - last.start

        if (gap <= 30) {
            currentGroup.push(current)
        } else {
            groups.push(currentGroup)
            currentGroup = [current]
        }
    }

    if (currentGroup.length) {
        groups.push(currentGroup)
    }

    const slots = timeSlots.value

    if (!slots || !slots.length) return layout

    const startMin = parseTime(slots[0] ?? '')

    if (startMin == null) return layout

    for (const group of groups) {
        const ordersCount = group.length

        group.forEach((entry, order) => {
            const top = ((entry.start - startMin) / 30) * 40
            const height = ((entry.end - entry.start) / 30) * 40

            let overlapOffset = 0

            for (const other of withTimes) {
                if (other.item.id === entry.item.id) continue

                const startDiff =
                    Math.abs(entry.start - other.start)

                const overlaps = entry.start < other.end && other.start < entry.end

                if (startDiff > 30 && overlaps) {
                    if (entry.start > other.start) {
                        overlapOffset = 4
                    }
                }
            }

            layout.set(entry.item.id, {
                top,
                height,
                order,
                ordersCount,
                overlapOffset,
            })
        })
    }

    return layout
}

function calcReservationVisible(items: (Order | Reservation)[]) {
    const result = new Map<string | number, number>()

    const withTimes = items
        .map((item) => {
            const times = getStartEnd(item)
            if (!times) return null
            return { item, start: times.start, end: times.end }
        })
        .filter(Boolean)
        .sort((a, b) => a!.start - b!.start) as {
            item: Order | Reservation
            start: number
            end: number
        }[]

    for (let i = 0; i < withTimes.length - 1; i++) {
        const first = withTimes[i]!
        const second = withTimes[i + 1]!
        const startGap = second.start - first.start

        if (startGap < 31 || startGap > 40) continue

        if (!('name_for_reservation' in first.item)) continue

        const percentOfVisibility = Math.max(0, Math.min(1, startGap / 60))
        result.set(first.item.id, percentOfVisibility)
    }

    return result
}

function getCardStyle(item: Order | Reservation, layout: Map<string | number, LayoutData>) {
    const data = layout.get(item.id)

    if (!data) return null

    const gap = 4
    const totalWidth = 80

    const width =
        (totalWidth - gap * (data.ordersCount - 1)) /
        data.ordersCount

    return {
        top: `${data.top}px`,
        height: `${data.height}px`,
        width: `${width}px`,
        left: `${data.order * (width + gap) + data.overlapOffset}px`,
        zIndex: data.order,
    }
}

onMounted(() => {
    timer = setInterval(() => {
        now.value = Date.now()
    }, 60000)
})

onUnmounted(() => {
    if (timer) clearInterval(timer)
})
</script>
