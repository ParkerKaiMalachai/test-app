<template>
  <header class="w-full flex items-center justify-between app-container">
    <h2>AIRESTO | Супра</h2>
    <div class="flex items-center justify-between gap-2">
      <Input :icon="SearchIcon" placeholder="⌘+Л поиск по имени" />
      <div class="flex items-center justify-between gap-2">
        <Button
          v-for="action in actions"
          :key="action.id"
          :action="action"
          @click="action.handler"
        />
      </div>
    </div>
  </header>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import SearchIcon from '../assets/icons/search.svg'
import ThemeIcon from '../assets/icons/theme.svg'
import LogoutIcon from '../assets/icons/logout.svg'
import Button from './ui/Button.vue'
import Input from './ui/Input.vue'
import { useTheme } from '@/composables/useTheme.ts'

const { toggleTheme } = useTheme()

const actions = ref<
  { id: string; capture: string; icon: string; tooltip: string; handler: () => void }[]
>([
  {
    id: 'change theme',
    capture: '',
    icon: ThemeIcon,
    tooltip: 'Change Theme',
    handler: handleSwitchTheme,
  },
  {
    id: 'logout',
    capture: 'Выйти',
    icon: LogoutIcon,
    tooltip: '',
    handler: handleLogout,
  },
])

function handleSwitchTheme() {
  toggleTheme()
}

function handleLogout() {}
</script>
