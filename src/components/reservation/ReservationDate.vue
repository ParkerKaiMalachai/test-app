<template>
    <div class="flex flex-col items-start gap-1">
        <span>Дата</span>
        <div class="flex items-center justify-center gap-2">
            <Tab v-for="day in formattedDays" :title="day.formattedDate ?? ''" :subtitle="truncateText(day.day, 7)"
                :selected="selectedDay === day.date" :key="day.date"
                @click="handleSelectDate(day.date ?? '')" />
        </div>
    </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import Tab from '../ui/Tab.vue';
import { formatDate, formatDayName, truncateText } from '@/utils/formatting';

const props = defineProps<{
    selectedDay: string,
    availableDays: string[],
}>()

const emit = defineEmits<{
    'select:date': [value: string]
}>()
const formattedDays = computed(() => {
    return props.availableDays.map((day) => ({ date: day, formattedDate: formatDate(day), day: formatDayName(day) }))
})

function handleSelectDate(date: string) {
    emit('select:date', date)
}
</script>