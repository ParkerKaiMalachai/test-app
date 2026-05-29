<template>
    <div class="flex justify-center items-start h-10">
        <span>{{ time }}</span>
    </div>
</template>

<script setup lang="ts">

defineProps<{
    time: string
}>()
</script>