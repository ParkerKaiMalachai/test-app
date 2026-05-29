<template>
    <div class="flex flex-col py-8 app-container gap-4">
        <h1>Бронирования</h1>
        <ReservationDate v-if="schedulerStore.scheduleData" :selected-day="schedulerStore.selectedDay"
            :available-days="schedulerStore.scheduleData?.available_days ?? []" @select:date="handleSelectDate"
            @select:zone="toggleSelectZone" />
        <ReservationZone :zones="ZONES" :selected-zones="schedulerStore.selectedZones"
            @select:zone="toggleSelectZone" />
    </div>
</template>

<script setup lang="ts">
import { useSchedulerStore } from '@/stores/scheduler'
import ReservationDate from './ReservationDate.vue'
import ReservationZone from './ReservationZone.vue';
import { ZONES, type Zone } from '@/types/scheduler';

const schedulerStore = useSchedulerStore()

function handleSelectDate(date: string) {
    schedulerStore.selectedDay = date
}

function toggleSelectZone(zones: Zone[]) {
    schedulerStore.selectedZones = zones
}

</script>
