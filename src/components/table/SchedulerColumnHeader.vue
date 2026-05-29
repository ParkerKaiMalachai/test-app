<template>
    <div class="flex flex-col items-center justify-between w-20 p-2">
        <div class="flex items-center gap-1 justify-between">
            <span class="flex items-center">#<p>{{ tableNumber }}</p></span>
            <span>{{ tableCapacity }} чел</span>
        </div>
        <span>{{ truncatedZone }}</span>
    </div>
</template>

<script setup lang="ts">
import type { Zone } from '@/types/scheduler';
import { truncateText } from '@/utils/formatting';
import { computed } from 'vue';


const props = defineProps<{
    tableNumber: string,
    tableCapacity: number,
    tableZone: Zone
}>()

const truncatedZone = computed(() => truncateText(props.tableZone, 10))
</script>