<script setup lang="ts">
import BaseTooltip from '@/components/atoms/BaseTooltip.vue'
import { ref, computed, useAttrs, useId, type StyleValue } from 'vue'
import { Eye, EyeOff, X } from '@lucide/vue'

defineOptions({ inheritAttrs: false })

const attrs = useAttrs()
const generatedId = useId()
const inputId = () => String(attrs.id || generatedId)
const inputAttrs = () => Object.fromEntries(
  Object.entries(attrs).filter(([key]) => !['class', 'style'].includes(key))
)

interface Props {
  modelValue?: string | number
  label?: string
  type?: string
  placeholder?: string
  hint?: string
  error?: string
  disabled?: boolean
  required?: boolean
  clearable?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  modelValue: '',
  type: 'text',
  disabled: false,
  required: false,
  clearable: false
})

const emit = defineEmits<{
  'update:modelValue': [value: string]
}>()

const showPassword = ref(false)

const inputType = computed(() => {
  if (props.type === 'password') {
    return showPassword.value ? 'text' : 'password'
  }
  return props.type
})

const hasValue = computed(() => props.modelValue !== '' && props.modelValue !== undefined && props.modelValue !== null)
</script>

<template>
  <div class="w-full space-y-1.5" :class="attrs.class" :style="attrs.style as StyleValue">
    <label v-if="label" :for="inputId()" class="block text-theme-sm font-medium text-gray-700 dark:text-gray-300">
      {{ label }}
      <span v-if="required" class="text-error-500">*</span>
    </label>

    <div class="relative flex items-center">
      <div v-if="$slots['icon-left']" class="pointer-events-none absolute left-3.5 text-gray-400">
        <slot name="icon-left" />
      </div>

      <input
        v-bind="inputAttrs()"
        :id="inputId()"
        :aria-invalid="error ? true : undefined"
        :aria-describedby="[attrs['aria-describedby'], error || hint ? `${inputId()}-message` : ''].filter(Boolean).join(' ') || undefined"
        :type="inputType"
        :value="modelValue"
        :placeholder="placeholder"
        :disabled="disabled"
        :required="required"
        @input="emit('update:modelValue', ($event.target as HTMLInputElement).value)"
        :class="[
          'w-full rounded-lg border bg-white py-2.5 text-theme-sm text-gray-800 shadow-theme-xs placeholder:text-gray-400 transition-colors duration-150 focus:outline-none focus:ring-4 dark:bg-gray-900 dark:text-white/90 dark:placeholder:text-gray-500 disabled:cursor-not-allowed disabled:bg-gray-50 disabled:opacity-60 dark:disabled:bg-gray-800',
          $slots['icon-left'] ? 'pl-10' : 'pl-3.5',
          type === 'password' || (clearable && hasValue) || $slots['icon-right'] ? 'pr-10' : 'pr-3.5',
          error
            ? 'border-error-500 focus:border-error-500 focus:ring-error-500/15'
            : 'border-gray-300 enabled:hover:not-focus:border-gray-400 focus:border-brand-300 focus:ring-brand-500/12 dark:border-gray-700 dark:enabled:hover:not-focus:border-gray-600 dark:focus:border-brand-800'
        ]"
      />

      <div class="absolute right-3 flex items-center gap-1">
        <BaseTooltip
          v-if="clearable && hasValue && !disabled"
          v-slot="{ tooltipId }"
          text="Clear input"
          position="top"
        >
          <button
            type="button"
            :aria-describedby="tooltipId"
            @click="emit('update:modelValue', '')"
            aria-label="Clear input"
            class="rounded-md p-0.5 text-gray-400 hover:bg-gray-100 hover:text-gray-600 dark:hover:bg-gray-800 dark:hover:text-gray-200"
          >
            <X class="h-3.5 w-3.5" />
          </button>
        </BaseTooltip>

        <BaseTooltip
          v-if="type === 'password'"
          v-slot="{ tooltipId }"
          :text="showPassword ? 'Hide password' : 'Show password'"
          position="top"
        >
          <button
            type="button"
            :aria-describedby="tooltipId"
            @click="showPassword = !showPassword"
            :aria-label="showPassword ? 'Hide password' : 'Show password'"
            :aria-pressed="showPassword"
            :disabled="disabled"
            class="rounded-md p-1 text-gray-500 enabled:hover:bg-gray-100 enabled:hover:text-gray-700 disabled:opacity-50 dark:text-gray-400 dark:enabled:hover:bg-gray-800 dark:enabled:hover:text-gray-200"
          >
            <EyeOff v-if="showPassword" class="h-4 w-4" />
            <Eye v-else class="h-4 w-4" />
          </button>
        </BaseTooltip>

        <slot v-if="!clearable && type !== 'password'" name="icon-right" />
      </div>
    </div>

    <p v-if="error" :id="`${inputId()}-message`" class="text-theme-xs font-medium text-error-500">{{ error }}</p>
    <p v-else-if="hint" :id="`${inputId()}-message`" class="text-theme-xs text-gray-500 dark:text-gray-400">{{ hint }}</p>
  </div>
</template>
