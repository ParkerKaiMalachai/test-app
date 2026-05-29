<template>
    <div class="flex flex-col items-start gap-1">
        <span>Отображаемые зоны</span>
        <div class="flex items-center justify-center gap-2">
            <Tab v-for="zone in zones" :title="zone" :selected="selectedZones.includes(zone)" :key="zone"
                @click="toggleSelectZone(zone)" />
        </div>
    </div>
</template>

<script setup lang="ts">
import type { Zone } from '@/types/scheduler';
import Tab from '../ui/Tab.vue';
import { ref } from 'vue';

const props = defineProps<{
    zones: readonly Zone[],
    selectedZones: Zone[]
}>()

const emit = defineEmits<{
    'select:zone': [zone: Zone[]]
}>()

const selectedZones = ref<Zone[]>(props.selectedZones)

function toggleSelectZone(zone: Zone) {
    if (selectedZones.value.includes(zone) && selectedZones.value.length === 1) return;

    
    if (selectedZones.value.includes(zone)) {
        selectedZones.value = selectedZones.value.filter((item) => item !== zone)
    } else {
        selectedZones.value.push(zone)
    }
    emit('select:zone', selectedZones.value)
}
</script>