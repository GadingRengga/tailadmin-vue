<script setup lang="ts">
import KanbanBoard from '@/components/organisms/KanbanBoard.vue'
</script>

<template>
  <div class="space-y-6">
    <div>
      <h1 class="text-2xl font-bold tracking-tight text-gray-900 dark:text-white">Kanban Board</h1>
      <p class="mt-1 text-sm text-gray-500 dark:text-gray-400">
        Drag and drop cards across columns or click "+" to add new tasks.
      </p>
    </div>

    <KanbanBoard />
  </div>
</template>
