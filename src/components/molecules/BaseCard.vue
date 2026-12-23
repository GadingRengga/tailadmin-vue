<script setup lang="ts">
interface Props {
  title?: string
  subtitle?: string
  padding?: boolean
  hoverable?: boolean
  bordered?: boolean
}

withDefaults(defineProps<Props>(), {
  padding: true,
  hoverable: false,
  bordered: true
})
</script>

<template>
  <div
    :class="[
      'flex flex-col rounded-2xl bg-white dark:bg-gray-900',
      bordered ? 'border border-gray-200 dark:border-gray-800' : '',
      hoverable ? 'transition-colors hover:border-gray-300 dark:hover:border-gray-700' : ''
    ]"
  >
    <div
      v-if="title || subtitle || $slots.header || $slots.actions"
      class="flex flex-wrap items-center justify-between gap-3 px-5 pt-5 sm:px-6"
    >
      <slot name="header">
        <div class="min-w-0">
          <h3 v-if="title" class="text-base font-semibold text-gray-900 dark:text-white">
            {{ title }}
          </h3>
          <p v-if="subtitle" class="mt-0.5 text-theme-sm text-gray-500 dark:text-gray-400">
            {{ subtitle }}
          </p>
        </div>
      </slot>
      <div v-if="$slots.actions" class="flex flex-wrap items-center gap-2">
        <slot name="actions" />
      </div>
    </div>

    <div :class="['flex-1', padding ? 'p-5 sm:p-6' : '']">
      <slot />
    </div>

    <div
      v-if="$slots.footer"
      class="border-t border-gray-100 bg-gray-50/60 px-5 py-3.5 sm:px-6 rounded-b-2xl dark:border-gray-800 dark:bg-gray-900/60"
    >
      <slot name="footer" />
    </div>
  </div>
</template>
