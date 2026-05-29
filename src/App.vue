<template>
  <Header />
  <ReservationCard />
  <SchedulerTable />
</template>

<script setup lang="ts">
import { onMounted } from 'vue'
import Header from './components/Header.vue'
import ReservationCard from './components/reservation/ReservationCard.vue'
import { useSchedulerStore } from './stores/scheduler'
import SchedulerTable from './components/table/SchedulerTable.vue'

const { fetchData } = useSchedulerStore()

onMounted(() => fetchData())
</script>
