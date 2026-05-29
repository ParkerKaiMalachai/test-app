<template>
    <button class="flex flex-col gap-1 cursor-pointer rounded-lg py-1 px-2 transition-colors"
        :class="selected ? 'bg-tab-active-bg hover:bg-tab-active-bg-hover' : 'bg-tab-default-bg hover:bg-tab-default-bg-hover'"
        @click="emit('click')">
        <p>{{ title }}</p>
        <p v-if="subtitle">{{ subtitle }}</p>
    </button>
</template>

<script setup lang="ts">

defineProps<{
    title: string
    subtitle?: string | undefined
    selected: boolean
}>()

const emit = defineEmits<{
    'click': []
}>()
</script>
