<template>
  <button
    class="flex items-center justify-center min-w-6 min-h-6 gap-1 cursor-pointer bg-primary-bg transition-colors rounded-sm sm:p-1.5 hover:bg-action-btn-bg-hover active:bg-action-btn-bg-active"
  >
    <img v-if="action.icon" :src="action.icon" alt="action icon" />
    <p v-if="action.capture" :class="action.icon ? 'hidden sm:block' : 'text-[10px] leading-none'">
      {{ action.capture }}
    </p>
  </button>
</template>

<script setup lang="ts">
defineProps<{
  action: { id: string; capture: string; icon?: string; tooltip?: string }
}>()
</script>
