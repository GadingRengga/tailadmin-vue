<script setup lang="ts">
import { computed, useId } from 'vue'

const inputId = useId()

interface Props {
  modelValue: number
  min?: number
  max?: number
  step?: number
  label?: string
  unit?: string
  disabled?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  min: 0,
  max: 100,
  step: 1,
  unit: '',
  disabled: false
})

const emit = defineEmits<{
  'update:modelValue': [value: number]
}>()

const percent = computed(() => {
  const span = props.max - props.min
  if (span <= 0) return 0
  return Math.min(100, Math.max(0, ((props.modelValue - props.min) / span) * 100))
})
</script>

<template>
  <div class="w-full space-y-2">
    <div v-if="label" class="flex items-center justify-between text-theme-sm">
      <label :for="inputId" class="font-medium text-gray-700 dark:text-gray-300">{{ label }}</label>
      <span class="rounded-md bg-brand-50 px-2 py-0.5 text-theme-xs font-semibold text-brand-600 dark:bg-brand-500/15 dark:text-brand-400">
        {{ modelValue }}{{ unit }}
      </span>
    </div>

    <div class="relative flex items-center">
      <input
        :id="inputId"
        :aria-label="label || 'Range value'"
        type="range"
        :value="modelValue"
        :min="min"
        :max="max"
        :step="step"
        :disabled="disabled"
        @input="emit('update:modelValue', Number(($event.target as HTMLInputElement).value))"
        class="h-2 w-full cursor-pointer appearance-none rounded-full bg-gray-200 accent-brand-500 disabled:cursor-not-allowed disabled:opacity-50 dark:bg-gray-800"
        :style="{
          background: `linear-gradient(to right, var(--color-brand-500) 0%, var(--color-brand-500) ${percent}%, transparent ${percent}%)`
        }"
      />
    </div>

    <div class="flex justify-between text-theme-xs text-gray-400">
      <span>{{ min }}{{ unit }}</span>
      <span>{{ max }}{{ unit }}</span>
    </div>
  </div>
</template>
