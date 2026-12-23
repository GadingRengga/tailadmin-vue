<script setup lang="ts">
import BaseBadge from '@/components/atoms/BaseBadge.vue'

export interface TimelineItem {
  id: string | number
  title: string
  description?: string
  time: string
  badge?: string
  variant?: 'primary' | 'success' | 'warning' | 'danger' | 'neutral'
}

interface Props {
  items: TimelineItem[]
}

defineProps<Props>()

const dotColor = (v?: TimelineItem['variant']) => {
  switch (v) {
    case 'success':
      return 'bg-success-500 ring-success-500/20'
    case 'warning':
      return 'bg-warning-500 ring-warning-500/20'
    case 'danger':
      return 'bg-error-500 ring-error-500/20'
    case 'neutral':
      return 'bg-gray-400 ring-gray-400/20'
    default:
      return 'bg-brand-500 ring-brand-500/20'
  }
}
</script>

<template>
  <ol class="relative ml-2.5 border-l border-gray-200 space-y-6 dark:border-gray-800">
    <li v-for="item in items" :key="item.id" class="ml-6">
      <span
        :class="[
          'absolute -left-2 mt-1 flex h-4 w-4 items-center justify-center rounded-full ring-4',
          dotColor(item.variant)
        ]"
      />
      <div class="flex flex-wrap items-center justify-between gap-2">
        <div class="flex items-center gap-2">
          <h4 class="text-theme-sm font-semibold text-gray-900 dark:text-white">{{ item.title }}</h4>
          <BaseBadge v-if="item.badge" :variant="item.variant || 'primary'" size="sm">{{ item.badge }}</BaseBadge>
        </div>
        <time class="text-theme-xs text-gray-400">{{ item.time }}</time>
      </div>
      <p v-if="item.description" class="mt-1 text-theme-xs leading-relaxed text-gray-500 dark:text-gray-400">
        {{ item.description }}
      </p>
    </li>
  </ol>
</template>
