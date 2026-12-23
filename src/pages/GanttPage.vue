<script setup lang="ts">
import GanttChart from '@/components/organisms/GanttChart.vue'
</script>

<template>
  <div class="space-y-6">
    <div>
      <h1 class="text-2xl font-bold tracking-tight text-gray-900 dark:text-white">Gantt Chart Table</h1>
      <p class="mt-1 text-sm text-gray-500 dark:text-gray-400">
        Visual project timeline combining task metadata with interactive progress bars.
      </p>
    </div>

    <GanttChart />
  </div>
</template>
