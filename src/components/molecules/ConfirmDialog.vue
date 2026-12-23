<script setup lang="ts">
import { onUnmounted } from 'vue'
import { AlertTriangle, HelpCircle } from '@lucide/vue'
import BaseModal from '@/components/molecules/BaseModal.vue'
import BaseButton from '@/components/atoms/BaseButton.vue'
import { useConfirm } from '@/composables/useConfirm'

const { isOpen, options, respond } = useConfirm()
onUnmounted(() => respond(false))
</script>

<template>
  <BaseModal
    :model-value="isOpen"
    size="sm"
    :close-on-backdrop="false"
    @update:model-value="(v) => !v && respond(false)"
  >
    <div class="flex items-start gap-4">
      <div
        :class="[
          'flex h-11 w-11 shrink-0 items-center justify-center rounded-xl',
          options.variant === 'danger'
            ? 'bg-error-50 text-error-600 dark:bg-error-500/15 dark:text-error-400'
            : 'bg-brand-50 text-brand-600 dark:bg-brand-500/15 dark:text-brand-400'
        ]"
      >
        <AlertTriangle v-if="options.variant === 'danger'" class="h-5 w-5" />
        <HelpCircle v-else class="h-5 w-5" />
      </div>

      <div>
        <h3 class="text-base font-semibold text-gray-900 dark:text-white">{{ options.title }}</h3>
        <p class="mt-1 text-theme-sm text-gray-600 dark:text-gray-300">{{ options.message }}</p>
      </div>
    </div>

    <template #footer>
      <BaseButton variant="outline" size="sm" @click="respond(false)">
        {{ options.cancelText }}
      </BaseButton>
      <BaseButton
        :variant="options.variant === 'danger' ? 'danger' : 'primary'"
        size="sm"
        @click="respond(true)"
      >
        {{ options.confirmText }}
      </BaseButton>
    </template>
  </BaseModal>
</template>
