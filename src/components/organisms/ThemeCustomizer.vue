<script setup lang="ts">
import { Sun, Moon, Check, Globe } from '@lucide/vue'
import BaseDrawer from '@/components/molecules/BaseDrawer.vue'
import BaseButton from '@/components/atoms/BaseButton.vue'
import { useTheme, ACCENT_PRESETS, type AccentPreset } from '@/composables/useTheme'
import { useI18n, type Locale } from '@/composables/useI18n'

interface Props {
  modelValue: boolean
}

defineProps<Props>()

const emit = defineEmits<{
  'update:modelValue': [value: boolean]
}>()

const { isDark, accent, applyTheme, setAccent } = useTheme()
const { locale, setLocale, t } = useI18n()

const presetKeys = Object.keys(ACCENT_PRESETS) as AccentPreset[]

const resetDefaults = () => {
  applyTheme(false)
  setAccent('brand')
  setLocale('en')
}
</script>

<template>
  <BaseDrawer
    :model-value="modelValue"
    @update:model-value="emit('update:modelValue', $event)"
    :title="t('header.customizer')"
    subtitle="Personalize appearance, accent color, and language"
  >
    <div class="space-y-7">
      <!-- Theme Mode -->
      <div class="space-y-3">
        <p class="text-theme-xs font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400">
          Color Mode
        </p>
        <div class="grid grid-cols-2 gap-3">
          <button
            type="button"
            @click="applyTheme(false)"
            :class="[
              'flex items-center justify-center gap-2 rounded-xl border py-3 text-theme-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand-500/12',
              !isDark
                ? 'border-brand-500 bg-brand-50/70 text-brand-600 ring-2 ring-brand-500/15'
                : 'border-gray-200 text-gray-600 hover:bg-gray-50 dark:border-gray-800 dark:text-gray-300 dark:hover:bg-white/5'
            ]"
          >
            <Sun class="h-4 w-4" /> Light
          </button>
          <button
            type="button"
            @click="applyTheme(true)"
            :class="[
              'flex items-center justify-center gap-2 rounded-xl border py-3 text-theme-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand-500/12',
              isDark
                ? 'border-brand-500 bg-brand-500/15 text-brand-400 ring-2 ring-brand-500/15'
                : 'border-gray-200 text-gray-600 hover:bg-gray-50 dark:border-gray-800 dark:text-gray-300 dark:hover:bg-white/5'
            ]"
          >
            <Moon class="h-4 w-4" /> Dark
          </button>
        </div>
      </div>

      <!-- Brand Accent Color -->
      <div class="space-y-3">
        <p class="text-theme-xs font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400">
          Brand Accent Color
        </p>
        <div class="grid grid-cols-1 gap-2.5">
          <button
            v-for="key in presetKeys"
            :key="key"
            type="button"
            @click="setAccent(key)"
            :class="[
              'flex items-center justify-between rounded-xl border px-3.5 py-2.5 text-left transition-colors focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand-500/12',
              accent === key
                ? 'border-brand-500 bg-brand-50/60 dark:border-brand-400 dark:bg-brand-500/15'
                : 'border-gray-200 hover:bg-gray-50 dark:border-gray-800 dark:hover:bg-white/5'
            ]"
          >
            <div class="flex items-center gap-3">
              <span
                class="h-5 w-5 rounded-full shadow-xs ring-2 ring-white dark:ring-gray-900"
                :style="{ backgroundColor: ACCENT_PRESETS[key].swatch }"
              />
              <span class="text-theme-sm font-medium text-gray-800 dark:text-gray-200">
                {{ ACCENT_PRESETS[key].label }}
              </span>
            </div>
            <Check v-if="accent === key" class="h-4 w-4 text-brand-500" />
          </button>
        </div>
      </div>

      <!-- Language -->
      <div class="space-y-3">
        <p class="text-theme-xs font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400">
          Language
        </p>
        <div class="grid grid-cols-2 gap-3">
          <button
            v-for="lang in ([
              { code: 'en', label: 'English (EN)' },
              { code: 'id', label: 'Indonesia (ID)' }
            ] as { code: Locale; label: string }[])"
            :key="lang.code"
            type="button"
            @click="setLocale(lang.code)"
            :class="[
              'flex items-center justify-center gap-2 rounded-xl border py-2.5 text-theme-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand-500/12',
              locale === lang.code
                ? 'border-brand-500 bg-brand-50/70 text-brand-600 dark:border-brand-400 dark:bg-brand-500/15 dark:text-brand-300'
                : 'border-gray-200 text-gray-600 hover:bg-gray-50 dark:border-gray-800 dark:text-gray-300'
            ]"
          >
            <Globe class="h-3.5 w-3.5" /> {{ lang.label }}
          </button>
        </div>
      </div>
    </div>

    <template #footer>
      <BaseButton variant="outline" size="sm" @click="resetDefaults">Reset Defaults</BaseButton>
      <BaseButton variant="primary" size="sm" @click="emit('update:modelValue', false)">Done</BaseButton>
    </template>
  </BaseDrawer>
</template>
