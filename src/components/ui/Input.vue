<template>
  <div
    class="flex items-center justify-between bg-background md:w-3xs gap-2 rounded-lg border border-input-border p-1.5"
  >
    <img :src="icon" class="h-5 w-5 shrink-0 pointer-events-none" alt="input search icon" />
    <input
      type="text"
      class="min-w-0 flex-1 border-0 bg-transparent outline-none"
      :placeholder="placeholder"
      name="search"
    />
  </div>
</template>

<script setup lang="ts">
defineProps<{
  icon: string
  placeholder: string
}>()
</script>
