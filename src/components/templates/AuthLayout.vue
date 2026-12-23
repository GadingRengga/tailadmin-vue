<script setup lang="ts">
import { RouterLink } from 'vue-router'
import { ArrowLeft, Sun, Moon } from '@lucide/vue'
import BaseTooltip from '@/components/atoms/BaseTooltip.vue'
import ToastContainer from '@/components/molecules/ToastContainer.vue'
import { useTheme } from '@/composables/useTheme'

const { isDark, toggleTheme } = useTheme()
</script>

<template>
  <div class="relative flex min-h-dvh flex-col bg-white lg:flex-row dark:bg-gray-900">
    <main class="flex min-h-dvh w-full flex-col px-6 py-6 sm:px-10 lg:w-1/2 lg:px-12">
      <RouterLink
        to="/"
        class="inline-flex w-fit items-center gap-2 rounded-lg text-theme-sm text-gray-500 transition-colors hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"
      >
        <ArrowLeft class="h-4 w-4" aria-hidden="true" />
        Back to dashboard
      </RouterLink>
      <div class="mx-auto flex w-full max-w-md flex-1 items-center py-10 sm:py-12">
        <div class="w-full"><slot /></div>
      </div>
    </main>

    <aside
      class="relative isolate hidden w-1/2 items-center justify-center overflow-hidden bg-brand-950 px-10 lg:flex dark:bg-white/5"
      aria-label="TailAdmin"
    >
      <div
        aria-hidden="true"
        class="pointer-events-none absolute right-0 top-0 h-96 w-96 opacity-10 [background-image:linear-gradient(to_right,#fff_1px,transparent_1px),linear-gradient(to_bottom,#fff_1px,transparent_1px)] [background-size:48px_48px] [mask-image:linear-gradient(to_bottom_left,#000,transparent_75%)]"
      />
      <div
        aria-hidden="true"
        class="pointer-events-none absolute bottom-0 left-0 h-96 w-96 rotate-180 opacity-10 [background-image:linear-gradient(to_right,#fff_1px,transparent_1px),linear-gradient(to_bottom,#fff_1px,transparent_1px)] [background-size:48px_48px] [mask-image:linear-gradient(to_bottom_left,#000,transparent_75%)]"
      />
      <div class="relative flex max-w-xs flex-col items-center text-center">
        <RouterLink to="/" class="mb-4 inline-block rounded-lg">
          <img src="/images/logo/auth-logo.svg" width="231" height="48" alt="TailAdmin" />
        </RouterLink>
        <p class="text-base leading-6 text-gray-400 dark:text-white/60">
          Tailwind CSS dashboard template with reusable Vue components.
        </p>
      </div>
    </aside>

    <BaseTooltip
      v-slot="{ tooltipId }"
      :text="isDark ? 'Switch to light mode' : 'Switch to dark mode'"
      position="left"
      class="fixed bottom-6 right-6 z-50 max-sm:hidden"
    >
      <button
        type="button"
        :aria-describedby="tooltipId"
        :aria-label="isDark ? 'Switch to light mode' : 'Switch to dark mode'"
        class="flex h-12 w-12 items-center justify-center rounded-full border border-gray-200 bg-white text-gray-500 shadow-theme-sm transition-colors hover:bg-gray-100 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-400 dark:hover:bg-gray-700"
        @click="toggleTheme"
      >
        <Sun v-if="isDark" class="h-5 w-5" aria-hidden="true" />
        <Moon v-else class="h-5 w-5" aria-hidden="true" />
      </button>
    </BaseTooltip>
    <ToastContainer />
  </div>
</template>
