<template>
    <div
        class="relative h-10 w-20 cell-container"
        :data-row="row"
        :data-col="col"
    />
</template>

<script setup lang="ts">
defineProps<{
    row: number
    col: number
}>()
</script>
