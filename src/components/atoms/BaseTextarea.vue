<script setup lang="ts">
import { computed, useAttrs, useId, type StyleValue } from 'vue'

defineOptions({ inheritAttrs: false })

const attrs = useAttrs()
const generatedId = useId()
const inputId = () => String(attrs.id || generatedId)
const inputAttrs = () => Object.fromEntries(
  Object.entries(attrs).filter(([key]) => !['class', 'style'].includes(key))
)

interface Props {
  modelValue?: string
  label?: string
  placeholder?: string
  rows?: number
  maxLength?: number
  hint?: string
  error?: string
  disabled?: boolean
  required?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  modelValue: '',
  rows: 4,
  disabled: false,
  required: false
})

const emit = defineEmits<{
  'update:modelValue': [value: string]
}>()

const charCount = computed(() => props.modelValue?.length ?? 0)
</script>

<template>
  <div class="w-full space-y-1.5" :class="attrs.class" :style="attrs.style as StyleValue">
    <div v-if="label || maxLength" class="flex items-center justify-between">
      <label v-if="label" :for="inputId()" class="block text-theme-sm font-medium text-gray-700 dark:text-gray-300">
        {{ label }}
        <span v-if="required" class="text-error-500">*</span>
      </label>
      <span v-if="maxLength" class="text-theme-xs text-gray-400">
        {{ charCount }} / {{ maxLength }}
      </span>
    </div>

    <textarea
      v-bind="inputAttrs()"
      :id="inputId()"
      :aria-invalid="error ? true : undefined"
      :aria-describedby="[attrs['aria-describedby'], error || hint ? `${inputId()}-message` : ''].filter(Boolean).join(' ') || undefined"
      :value="modelValue"
      :rows="rows"
      :maxlength="maxLength"
      :placeholder="placeholder"
      :disabled="disabled"
      :required="required"
      @input="emit('update:modelValue', ($event.target as HTMLTextAreaElement).value)"
      :class="[
        'w-full rounded-lg border bg-white px-3.5 py-2.5 text-theme-sm text-gray-800 shadow-theme-xs placeholder:text-gray-400 transition-colors duration-150 focus:outline-none focus:ring-4 dark:bg-gray-900 dark:text-white/90 dark:placeholder:text-gray-500 disabled:cursor-not-allowed disabled:bg-gray-50 disabled:opacity-60 dark:disabled:bg-gray-800',
        error
          ? 'border-error-500 focus:border-error-500 focus:ring-error-500/15'
          : 'border-gray-300 enabled:hover:not-focus:border-gray-400 focus:border-brand-300 focus:ring-brand-500/12 dark:border-gray-700 dark:enabled:hover:not-focus:border-gray-600 dark:focus:border-brand-800'
      ]"
    />

    <p v-if="error" :id="`${inputId()}-message`" class="text-theme-xs font-medium text-error-500">{{ error }}</p>
    <p v-else-if="hint" :id="`${inputId()}-message`" class="text-theme-xs text-gray-500 dark:text-gray-400">{{ hint }}</p>
  </div>
</template>
