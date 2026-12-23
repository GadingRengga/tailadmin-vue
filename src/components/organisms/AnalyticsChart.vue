<script setup lang="ts">
import { computed, ref, useId, watch, onMounted, onUnmounted } from 'vue'
import BaseCard from '@/components/molecules/BaseCard.vue'

const chartId = useId()
const period = ref<'monthly' | 'quarterly'>('monthly')
const activeIndex = ref<number | null>(null)
const monthly = [
  { label: 'Jan', revenue: 42, expenses: 24 },
  { label: 'Feb', revenue: 58, expenses: 28 },
  { label: 'Mar', revenue: 52, expenses: 31 },
  { label: 'Apr', revenue: 74, expenses: 36 },
  { label: 'May', revenue: 68, expenses: 32 },
  { label: 'Jun', revenue: 89, expenses: 41 },
  { label: 'Jul', revenue: 82, expenses: 38 },
  { label: 'Aug', revenue: 95, expenses: 44 },
  { label: 'Sep', revenue: 79, expenses: 39 },
  { label: 'Oct', revenue: 91, expenses: 43 },
  { label: 'Nov', revenue: 98, expenses: 45 },
  { label: 'Dec', revenue: 88, expenses: 40 }
]

const points = computed(() => {
  if (period.value === 'monthly') return monthly
  return Array.from({ length: 4 }, (_, index) => {
    const quarter = monthly.slice(index * 3, index * 3 + 3)
    return {
      label: `Q${index + 1}`,
      revenue: quarter.reduce((sum, point) => sum + point.revenue, 0),
      expenses: quarter.reduce((sum, point) => sum + point.expenses, 0)
    }
  })
})
const revenue = monthly.reduce((sum, point) => sum + point.revenue, 0)
const expenses = monthly.reduce((sum, point) => sum + point.expenses, 0)
const maxValue = computed(() => Math.ceil(Math.max(...points.value.map((point) => point.revenue)) / 50) * 50)
const ticks = computed(() => Array.from({ length: 5 }, (_, index) => (maxValue.value / 4) * index))
const selectedPoint = computed(() => points.value[activeIndex.value ?? points.value.length - 1])
const containerRef = ref<HTMLElement | null>(null)
const svgWidth = ref(680)
let observer: ResizeObserver | null = null
let resizeFrame = 0
const svgHeight = 230
const padLeft = 48
const padRight = 16
const padTop = 16
const padBottom = 30
const yFor = (value: number) =>
  svgHeight - padBottom - (value / maxValue.value) * (svgHeight - padTop - padBottom)
const coordinates = computed(() =>
  points.value.map((point, index) => ({
    ...point,
    x: padLeft + (index * (svgWidth.value - padLeft - padRight)) / Math.max(1, points.value.length - 1),
    yRevenue: yFor(point.revenue),
    yExpenses: yFor(point.expenses)
  }))
)
const revenuePath = computed(() =>
  coordinates.value.map((point, index) => `${index ? 'L' : 'M'} ${point.x} ${point.yRevenue}`).join(' ')
)
const expensePath = computed(() =>
  coordinates.value.map((point, index) => `${index ? 'L' : 'M'} ${point.x} ${point.yExpenses}`).join(' ')
)

watch(period, () => {
  activeIndex.value = null
})

onMounted(() => {
  const updateWidth = () => {
    if (containerRef.value) svgWidth.value = Math.max(200, containerRef.value.clientWidth)
  }
  updateWidth()
  observer = new ResizeObserver(() => {
    cancelAnimationFrame(resizeFrame)
    resizeFrame = requestAnimationFrame(updateWidth)
  })
  if (containerRef.value) observer.observe(containerRef.value)
})
onUnmounted(() => {
  observer?.disconnect()
  cancelAnimationFrame(resizeFrame)
})
</script>

<template>
  <BaseCard title="Revenue and expenses" subtitle="Sample financial data · 2026 · USD thousands">
    <template #actions>
      <div
        class="inline-flex gap-1 rounded-lg bg-gray-100 p-1 dark:bg-gray-800"
        role="group"
        aria-label="Chart period"
      >
        <button
          v-for="option in ['monthly', 'quarterly'] as const"
          :key="option"
          type="button"
          :aria-pressed="period === option"
          class="rounded-md px-3 py-1.5 text-theme-xs font-medium capitalize transition-colors focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand-500/12"
          :class="
            period === option
              ? 'bg-white text-gray-950 shadow-theme-xs dark:bg-gray-700 dark:text-white'
              : 'text-gray-600 dark:text-gray-400'
          "
          @click="period = option"
        >
          {{ option }}
        </button>
      </div>
    </template>

    <div class="mb-5 flex flex-wrap gap-x-8 gap-y-3">
      <div>
        <p class="flex items-center gap-2 text-theme-xs text-gray-600 dark:text-gray-400">
          <span class="h-2 w-2 rounded-full bg-brand-600" />Annual revenue
        </p>
        <p class="mt-1 text-xl font-semibold tabular-nums text-gray-950 dark:text-white">
          ${{ revenue.toLocaleString() }}k
        </p>
      </div>
      <div>
        <p class="flex items-center gap-2 text-theme-xs text-gray-600 dark:text-gray-400">
          <span class="h-2 w-2 rounded-full bg-gray-400" />Annual expenses
        </p>
        <p class="mt-1 text-xl font-semibold tabular-nums text-gray-950 dark:text-white">
          ${{ expenses.toLocaleString() }}k
        </p>
      </div>
    </div>

    <div ref="containerRef" class="min-w-0">
      <svg
        :viewBox="`0 0 ${svgWidth} ${svgHeight}`"
        class="block w-full"
        role="group"
        :aria-labelledby="chartId"
      >
        <title :id="chartId">
          Monthly or quarterly revenue and expenses in thousands of US dollars. Select a point for its values.
        </title>
        <g v-for="tick in ticks" :key="tick">
          <line
            :x1="padLeft"
            :x2="svgWidth - padRight"
            :y1="yFor(tick)"
            :y2="yFor(tick)"
            class="stroke-gray-100 dark:stroke-gray-800"
          />
          <text
            :x="padLeft - 10"
            :y="yFor(tick) + 4"
            text-anchor="end"
            class="fill-gray-500 text-theme-xs tabular-nums"
          >
            {{ Math.round(tick) }}k
          </text>
        </g>
        <path
          :d="expensePath"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
          stroke-dasharray="4 4"
          class="text-gray-400"
        />
        <path
          :d="revenuePath"
          fill="none"
          stroke="var(--color-brand-600)"
          stroke-width="2"
          stroke-linejoin="round"
        />
        <g v-for="(point, index) in coordinates" :key="point.label">
          <circle
            :cx="point.x"
            :cy="point.yRevenue"
            :r="activeIndex === index ? 5 : 3.5"
            fill="var(--color-brand-600)"
            role="button"
            tabindex="0"
            :aria-label="`${point.label}: revenue ${point.revenue} thousand dollars, expenses ${point.expenses} thousand dollars`"
            class="cursor-pointer stroke-white outline-none focus:stroke-brand-300 dark:stroke-gray-900"
            stroke-width="2"
            @mouseenter="activeIndex = index"
            @focus="activeIndex = index"
            @click="activeIndex = index"
            @keydown.enter.prevent="activeIndex = index"
            @keydown.space.prevent="activeIndex = index"
          />
          <text
            v-if="svgWidth >= 480 || index % 2 === 0 || index === coordinates.length - 1"
            :x="point.x"
            :y="svgHeight - 6"
            text-anchor="middle"
            class="fill-gray-500 text-theme-xs"
          >
            {{ point.label }}
          </text>
        </g>
      </svg>
    </div>
    <label class="mt-3 inline-flex items-center gap-2 text-theme-xs text-gray-600 dark:text-gray-400">
      Period
      <select
        v-model.number="activeIndex"
        class="rounded-md border border-gray-200 bg-white px-2 py-1.5 text-theme-sm dark:border-gray-700 dark:bg-gray-900"
      >
        <option :value="null">Latest</option>
        <option v-for="(point, index) in points" :key="point.label" :value="index">{{ point.label }}</option>
      </select>
    </label>
    <p
      class="mt-3 text-theme-sm tabular-nums text-gray-600 dark:text-gray-400"
      aria-live="polite"
      aria-atomic="true"
    >
      <span class="font-medium text-gray-900 dark:text-gray-100">{{ selectedPoint.label }}</span>
      · Revenue ${{ selectedPoint.revenue }}k · Expenses ${{ selectedPoint.expenses }}k
    </p>
  </BaseCard>
</template>
