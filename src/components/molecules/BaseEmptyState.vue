<script setup lang="ts">
import { Inbox } from '@lucide/vue'

interface Props {
  title?: string
  description?: string
}

withDefaults(defineProps<Props>(), {
  title: 'No data available',
  description: 'Get started by creating a new item or adjusting your filters.'
})
</script>

<template>
  <div
    class="flex flex-col items-center justify-center rounded-2xl border border-dashed border-gray-300 bg-white px-6 py-12 text-center dark:border-gray-700 dark:bg-gray-900"
  >
    <div class="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-gray-100 text-gray-400 dark:bg-gray-800">
      <slot name="icon">
        <Inbox class="h-7 w-7" />
      </slot>
    </div>
    <h3 class="text-base font-semibold text-gray-900 dark:text-white">{{ title }}</h3>
    <p class="mt-1 max-w-sm text-theme-xs text-gray-500 dark:text-gray-400">{{ description }}</p>
    <div v-if="$slots.action" class="mt-5">
      <slot name="action" />
    </div>
  </div>
</template>
