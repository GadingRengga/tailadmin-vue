<script setup lang="ts">
import { ref, computed, watch, nextTick, useId, onMounted, onUnmounted, type Component } from 'vue'

export interface TabItem {
  id: string
  label: string
  description?: string
  badge?: string | number
  icon?: Component
  disabled?: boolean
}

interface Props {
  modelValue: string
  tabs: TabItem[]
  variant?: 'underline' | 'pill' | 'bordered' | 'vertical'
  size?: 'sm' | 'md' | 'lg'
  fullWidth?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  variant: 'underline',
  size: 'md',
  fullWidth: false
})

const emit = defineEmits<{
  'update:modelValue': [id: string]
}>()

const tabsId = useId()
const tabListRef = ref<HTMLElement | null>(null)
const buttonRefs = ref<Record<string, HTMLButtonElement | null>>({})

const indicatorStyle = ref<{
  left?: string
  top?: string
  width?: string
  height?: string
  opacity: number
}>({ opacity: 0 })

const isVertical = computed(() => props.variant === 'vertical')

const sizeClasses = computed(() => {
  if (props.size === 'sm') return 'px-3 py-1.5 text-theme-xs'
  if (props.size === 'lg') return 'px-5 py-3 text-theme-sm'
  return 'px-4 py-2.5 text-theme-sm'
})

const updateIndicator = async () => {
  await nextTick()
  const activeEl = buttonRefs.value[props.modelValue]
  if (!activeEl) {
    indicatorStyle.value = { opacity: 0 }
    return
  }

  if (isVertical.value) {
    indicatorStyle.value = {
      top: `${activeEl.offsetTop}px`,
      height: `${activeEl.offsetHeight}px`,
      opacity: 1
    }
  } else {
    indicatorStyle.value = {
      left: `${activeEl.offsetLeft}px`,
      width: `${activeEl.offsetWidth}px`,
      opacity: 1
    }
  }

  if (typeof activeEl.scrollIntoView === 'function' && tabListRef.value) {
    const parent = tabListRef.value
    if (parent.scrollWidth > parent.clientWidth) {
      activeEl.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' })
    }
  }
}

const selectTab = (tab: TabItem) => {
  if (tab.disabled) return
  emit('update:modelValue', tab.id)
}

const onKeydown = (e: KeyboardEvent, currentIdx: number) => {
  const enabledTabs = props.tabs.filter((t) => !t.disabled)
  if (enabledTabs.length <= 1) return

  const nextKey = isVertical.value ? 'ArrowDown' : 'ArrowRight'
  const prevKey = isVertical.value ? 'ArrowUp' : 'ArrowLeft'

  let targetTab: TabItem | undefined

  if (e.key === nextKey || e.key === prevKey) {
    e.preventDefault()
    const step = e.key === nextKey ? 1 : -1
    let idx = currentIdx
    for (let i = 0; i < props.tabs.length; i++) {
      idx = (idx + step + props.tabs.length) % props.tabs.length
      if (!props.tabs[idx].disabled) {
        targetTab = props.tabs[idx]
        break
      }
    }
  } else if (e.key === 'Home') {
    e.preventDefault()
    targetTab = enabledTabs[0]
  } else if (e.key === 'End') {
    e.preventDefault()
    targetTab = enabledTabs[enabledTabs.length - 1]
  }

  if (targetTab) {
    emit('update:modelValue', targetTab.id)
    nextTick(() => {
      buttonRefs.value[targetTab!.id]?.focus()
    })
  }
}

watch(() => [props.modelValue, props.variant, props.size, props.tabs.length], updateIndicator)

let resizeObserver: ResizeObserver | null = null

onMounted(() => {
  updateIndicator()
  if (typeof ResizeObserver !== 'undefined' && tabListRef.value) {
    resizeObserver = new ResizeObserver(() => updateIndicator())
    resizeObserver.observe(tabListRef.value)
  }
})

onUnmounted(() => {
  resizeObserver?.disconnect()
})
</script>

<template>
  <div :class="isVertical ? 'flex flex-col gap-5 md:flex-row' : 'w-full'">
    <!-- Tab List Container -->
    <div
      ref="tabListRef"
      role="tablist"
      aria-label="Tabs"
      :aria-orientation="isVertical ? 'vertical' : 'horizontal'"
      :class="[
        'relative flex select-none',
        isVertical
          ? 'w-full shrink-0 flex-row gap-1 overflow-x-auto border-b border-gray-200 pb-2 md:w-60 md:flex-col md:border-b-0 md:border-r md:pb-0 md:pr-3 dark:border-gray-800'
          : variant === 'underline'
            ? 'items-center gap-1 overflow-x-auto border-b border-gray-200 dark:border-gray-800'
            : variant === 'pill'
              ? [
                  'items-center gap-1 overflow-x-auto rounded-xl border border-gray-200/80 bg-gray-100/90 p-1 dark:border-gray-800 dark:bg-gray-800/80',
                  fullWidth ? 'w-full' : 'w-fit max-w-full'
                ]
              : 'items-center gap-1.5 overflow-x-auto'
      ]"
    >
      <!-- Animated Sliding Indicator: Underline -->
      <span
        v-if="variant === 'underline'"
        aria-hidden="true"
        class="pointer-events-none absolute bottom-0 h-0.5 rounded-full bg-brand-500 transition-all duration-300 ease-out dark:bg-brand-400"
        :style="{
          left: indicatorStyle.left,
          width: indicatorStyle.width,
          opacity: indicatorStyle.opacity
        }"
      />

      <!-- Animated Sliding Indicator: Floating Pill -->
      <span
        v-if="variant === 'pill'"
        aria-hidden="true"
        class="pointer-events-none absolute inset-y-1 rounded-lg bg-white shadow-theme-xs ring-1 ring-gray-200/60 transition-all duration-300 ease-out dark:bg-gray-900 dark:ring-gray-700/70"
        :style="{
          left: indicatorStyle.left,
          width: indicatorStyle.width,
          opacity: indicatorStyle.opacity
        }"
      />

      <!-- Animated Sliding Indicator: Vertical Rail (md+) -->
      <span
        v-if="isVertical"
        aria-hidden="true"
        class="pointer-events-none absolute right-0 hidden w-0.5 rounded-full bg-brand-500 transition-all duration-300 ease-out md:block dark:bg-brand-400"
        :style="{
          top: indicatorStyle.top,
          height: indicatorStyle.height,
          opacity: indicatorStyle.opacity
        }"
      />

      <!-- Tab Buttons -->
      <button
        v-for="(tab, idx) in tabs"
        :key="tab.id"
        :ref="(el) => (buttonRefs[tab.id] = el as HTMLButtonElement | null)"
        type="button"
        role="tab"
        :id="`${tabsId}-${tab.id}`"
        :aria-controls="`${tabsId}-panel`"
        :disabled="tab.disabled"
        :tabindex="modelValue === tab.id ? 0 : -1"
        :aria-selected="modelValue === tab.id"
        @click="selectTab(tab)"
        @keydown="onKeydown($event, idx)"
        :class="[
          'relative z-10 inline-flex shrink-0 items-center gap-2 font-medium transition-colors duration-150 focus:outline-none focus-visible:ring-4 focus-visible:ring-brand-500/12',
          fullWidth && !isVertical ? 'flex-1 justify-center' : '',
          tab.disabled ? 'cursor-not-allowed opacity-45' : 'cursor-pointer',
          sizeClasses,
          isVertical
            ? [
                'w-auto justify-start rounded-xl text-left md:w-full',
                modelValue === tab.id
                  ? 'bg-brand-50/80 text-brand-600 dark:bg-brand-500/15 dark:text-brand-400'
                  : 'text-gray-600 hover:bg-gray-100/80 hover:text-gray-900 dark:text-gray-400 dark:hover:bg-white/5 dark:hover:text-gray-200'
              ]
            : variant === 'underline'
              ? [
                  'rounded-t-lg',
                  modelValue === tab.id
                    ? 'text-brand-600 dark:text-brand-400'
                    : 'text-gray-500 hover:bg-gray-50/80 hover:text-gray-800 dark:text-gray-400 dark:hover:bg-white/[0.03] dark:hover:text-gray-200'
                ]
              : variant === 'pill'
                ? [
                    'rounded-lg',
                    modelValue === tab.id
                      ? 'text-gray-900 dark:text-white'
                      : 'text-gray-500 hover:text-gray-800 dark:text-gray-400 dark:hover:text-gray-200'
                  ]
                : [
                    'rounded-xl border',
                    modelValue === tab.id
                      ? 'border-brand-500 bg-brand-50/70 text-brand-600 shadow-2xs dark:border-brand-400 dark:bg-brand-500/15 dark:text-brand-300'
                      : 'border-gray-200 bg-white text-gray-600 hover:border-gray-300 hover:text-gray-900 dark:border-gray-800 dark:bg-gray-900 dark:text-gray-400 dark:hover:border-gray-700'
                  ]
        ]"
      >
        <component
          :is="tab.icon"
          v-if="tab.icon"
          :class="[
            'h-4 w-4 shrink-0 transition-colors',
            modelValue === tab.id ? 'text-brand-500 dark:text-brand-400' : 'text-gray-400'
          ]"
        />

        <span class="min-w-0">
          <span class="block truncate">{{ tab.label }}</span>
          <span
            v-if="isVertical && tab.description"
            class="mt-0.5 hidden truncate text-theme-xs font-normal text-gray-400 md:block"
          >
            {{ tab.description }}
          </span>
        </span>

        <span
          v-if="tab.badge !== undefined"
          :class="[
            'ml-auto rounded-full px-2 py-0.5 text-theme-xs font-semibold leading-none transition-colors',
            modelValue === tab.id
              ? 'bg-brand-100/80 text-brand-700 dark:bg-brand-500/25 dark:text-brand-300'
              : 'bg-gray-200/80 text-gray-600 dark:bg-gray-700 dark:text-gray-300'
          ]"
        >
          {{ tab.badge }}
        </span>
      </button>
    </div>

    <!-- Tab Panel Content -->
    <div
      v-if="$slots.default"
      :id="`${tabsId}-panel`"
      role="tabpanel"
      :aria-labelledby="`${tabsId}-${modelValue}`"
      tabindex="0"
      :class="isVertical ? 'min-w-0 flex-1' : 'pt-5'"
    >
      <slot />
    </div>
  </div>
</template>
