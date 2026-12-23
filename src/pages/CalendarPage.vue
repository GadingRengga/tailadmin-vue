<script setup lang="ts">
import CalendarView from '@/components/organisms/CalendarView.vue'
</script>

<template>
  <div class="space-y-6">
    <div>
      <h1 class="text-2xl font-bold tracking-tight text-gray-900 dark:text-white">Team Calendar</h1>
      <p class="mt-1 text-sm text-gray-500 dark:text-gray-400">
        Click any date cell or "Add Event" to schedule meetings, releases, and design reviews.
      </p>
    </div>

    <CalendarView />
  </div>
</template>
