<script setup lang="ts">
import { useId } from 'vue'

const inputId = useId()

interface Props {
  modelValue: boolean
  label?: string
  ariaLabel?: string
  description?: string
  disabled?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  disabled: false
})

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
  <div class="flex items-start justify-between gap-3">
    <div v-if="label || description" class="space-y-0.5">
      <label
        :for="inputId"
        class="cursor-pointer text-theme-sm font-medium text-gray-800 dark:text-gray-200"
      >
        {{ label }}
      </label>
      <p v-if="description" :id="`${inputId}-description`" class="text-theme-xs text-gray-500 dark:text-gray-400">
        {{ description }}
      </p>
    </div>

    <button
      type="button"
      role="switch"
      :id="inputId"
      :aria-label="ariaLabel || label || 'Toggle option'"
      :aria-describedby="description ? `${inputId}-description` : undefined"
      :aria-checked="modelValue"
      :disabled="disabled"
      @click="toggle"
      :class="[
        'relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none focus:ring-4 focus:ring-brand-500/12 disabled:cursor-not-allowed disabled:opacity-50',
        modelValue ? 'bg-brand-500' : 'bg-gray-200 dark:bg-gray-700'
      ]"
    >
      <span
        :class="[
          'pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow-theme-sm ring-0 transition duration-200 ease-in-out',
          modelValue ? 'translate-x-5' : 'translate-x-0'
        ]"
      />
    </button>
  </div>
</template>
