<script setup lang="ts">
import { computed } from 'vue'
import { ChevronLeft, ChevronRight } from '@lucide/vue'

interface Props {
  page: number
  totalPages: number
}

const props = defineProps<Props>()

const emit = defineEmits<{
  'update:page': [page: number]
}>()

const pages = computed<(number | '...')[]>(() => {
  const total = props.totalPages
  const curr = props.page
  if (total <= 7) return Array.from({ length: total }, (_, i) => i + 1)

  const list: (number | '...')[] = [1]
  if (curr > 3) list.push('...')
  for (let i = Math.max(2, curr - 1); i <= Math.min(total - 1, curr + 1); i++) {
    list.push(i)
  }
  if (curr < total - 2) list.push('...')
  list.push(total)
  return list
})

const go = (p: number) => {
  if (p >= 1 && p <= props.totalPages && p !== props.page) {
    emit('update:page', p)
  }
}
</script>

<template>
  <nav aria-label="Pagination" class="inline-flex flex-wrap items-center gap-1">
    <button
      type="button"
      :disabled="page <= 1"
      @click="go(page - 1)"
      class="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-gray-200 bg-white text-gray-600 transition hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-40 dark:border-gray-800 dark:bg-gray-900 dark:text-gray-300 dark:hover:bg-gray-800"
      aria-label="Previous page"
    >
      <ChevronLeft class="h-4 w-4" />
    </button>

    <template v-for="(item, idx) in pages" :key="`${item}-${idx}`">
      <span v-if="item === '...'" class="px-2 text-theme-xs text-gray-400">...</span>
      <button
        v-else
        type="button"
        :aria-current="item === page ? 'page' : undefined"
        :aria-label="`Page ${item}`"
        @click="go(item)"
        :class="[
          'inline-flex h-9 min-w-9 items-center justify-center rounded-lg px-2.5 text-theme-xs font-semibold transition',
          item === page
            ? 'bg-brand-500 text-white shadow-xs'
            : 'border border-gray-200 bg-white text-gray-700 hover:bg-gray-50 dark:border-gray-800 dark:bg-gray-900 dark:text-gray-300 dark:hover:bg-gray-800'
        ]"
      >
        {{ item }}
      </button>
    </template>

    <button
      type="button"
      :disabled="page >= totalPages"
      @click="go(page + 1)"
      class="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-gray-200 bg-white text-gray-600 transition hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-40 dark:border-gray-800 dark:bg-gray-900 dark:text-gray-300 dark:hover:bg-gray-800"
      aria-label="Next page"
    >
      <ChevronRight class="h-4 w-4" />
    </button>
  </nav>
</template>
