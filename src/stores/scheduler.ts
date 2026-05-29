import { ref, computed } from 'vue'
import { defineStore } from 'pinia'
import { createSchedulerMock, eventDay } from '@/mocks/schedulerMock'
import type { SchedulerResponse, Zone } from '@/types/scheduler'

export const useSchedulerStore = defineStore('scheduler', () => {
  const scheduleData = ref<SchedulerResponse | null>(null)
  const selectedDay = ref<string>('')
  const selectedZones = ref<Zone[]>(['1 этаж', '2 этаж'])

  async function fetchData(day?: string) {
    scheduleData.value = createSchedulerMock()
    selectedDay.value = day ?? scheduleData.value.current_day
  }

  const filteredTables = computed(() => {
    if (!scheduleData.value || !selectedDay.value) return []

    return scheduleData.value.tables
      .filter((table) => selectedZones.value.includes(table.zone))
      .map((table) => ({
        ...table,
        orders: table.orders.filter((o) => eventDay(o.start_time) === selectedDay.value),
        reservations: table.reservations.filter(
          (r) => eventDay(r.seating_time) === selectedDay.value,
        ),
      }))
  })

  return { scheduleData, selectedDay, selectedZones, fetchData, filteredTables }
})
