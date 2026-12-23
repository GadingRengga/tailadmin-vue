<script setup lang="ts">
import { TrendingUp, TrendingDown } from '@lucide/vue'

interface Props {
  title: string
  value: string | number
  change?: string
  trend?: 'up' | 'down'
  subtitle?: string
  iconBg?: string
  bordered?: boolean
}

withDefaults(defineProps<Props>(), {
  trend: 'up',
  bordered: true,
  iconBg: 'bg-gray-100 text-gray-500 dark:bg-gray-800 dark:text-gray-400'
})
</script>

<template>
  <div
    class="flex h-full flex-col bg-white p-5 sm:p-6 dark:bg-gray-900"
    :class="bordered ? 'rounded-2xl border border-gray-200 dark:border-gray-800' : ''"
  >
    <div class="flex items-center justify-between gap-3">
      <p class="text-theme-sm font-medium text-gray-600 dark:text-gray-400">{{ title }}</p>
      <span
        v-if="$slots.icon"
        class="flex h-7 w-7 shrink-0 items-center justify-center rounded-md [&>svg]:h-4 [&>svg]:w-4"
        :class="iconBg"
      >
        <slot name="icon" />
      </span>
    </div>

    <p class="mt-3 text-title-sm font-semibold tracking-tight tabular-nums text-gray-950 dark:text-white">
      {{ value }}
    </p>

    <div v-if="change || subtitle" class="mt-2 flex flex-wrap items-center gap-x-2 gap-y-1 text-theme-xs">
      <span
        v-if="change"
        class="inline-flex items-center gap-1 font-medium tabular-nums"
        :class="
          trend === 'up' ? 'text-success-700 dark:text-success-400' : 'text-error-700 dark:text-error-400'
        "
      >
        <TrendingUp v-if="trend === 'up'" class="h-3 w-3" aria-hidden="true" />
        <TrendingDown v-else class="h-3 w-3" aria-hidden="true" />
        {{ change }}
      </span>
      <span v-if="subtitle" class="text-gray-500 dark:text-gray-400">{{ subtitle }}</span>
    </div>
  </div>
</template>
