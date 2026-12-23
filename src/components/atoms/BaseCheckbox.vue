<script setup lang="ts">
import { useId } from 'vue'
import { Check } from '@lucide/vue'

interface Props {
  modelValue: boolean
  label?: string
  ariaLabel?: string
  disabled?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  disabled: false
})

const inputId = useId()

const emit = defineEmits<{
  'update:modelValue': [value: boolean]
}>()

const toggle = () => {
  if (!props.disabled) {
    emit('update:modelValue', !props.modelValue)
  }
}
</script>

<template>
  <label
    :for="inputId"
    class="inline-flex items-center gap-2.5 select-none"
    :class="disabled ? 'cursor-not-allowed opacity-50' : 'cursor-pointer'"
  >
    <button
      type="button"
      role="checkbox"
      :id="inputId"
      :aria-label="ariaLabel || label || 'Select item'"
      :aria-checked="modelValue"
      :disabled="disabled"
      @click="toggle"
      :class="[
        'flex h-5 w-5 items-center justify-center rounded-md border transition-colors duration-150 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand-500/12 disabled:cursor-not-allowed',
        modelValue
          ? 'border-brand-500 bg-brand-500 text-white'
          : 'border-gray-300 bg-white enabled:hover:border-brand-500 dark:border-gray-700 dark:bg-gray-900 dark:enabled:hover:border-brand-400'
      ]"
    >
      <Check v-if="modelValue" class="h-3.5 w-3.5 stroke-[3]" />
    </button>
    <span v-if="label" class="text-theme-sm text-gray-700 dark:text-gray-300">{{ label }}</span>
  </label>
</template>
