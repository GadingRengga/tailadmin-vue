<script setup lang="ts">
import { RouterLink } from 'vue-router'
import { ArrowLeft, Compass } from '@lucide/vue'
import BaseButton from '@/components/atoms/BaseButton.vue'
</script>

<template>
  <div class="space-y-6 text-center sm:text-left">
    <div class="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-50 text-brand-600 dark:bg-brand-500/15 dark:text-brand-400">
      <Compass class="h-7 w-7" />
    </div>

    <div>
      <p class="text-sm font-semibold uppercase tracking-wider text-brand-600 dark:text-brand-400">Error 404</p>
      <h1 class="mt-2 text-3xl font-bold tracking-tight text-gray-900 dark:text-white">Page not found</h1>
      <p class="mt-2 text-sm text-gray-500 dark:text-gray-400">
        The page you are looking for doesn't exist or has been moved to another route.
      </p>
    </div>

    <div class="flex flex-wrap justify-center gap-3 sm:justify-start">
      <RouterLink to="/">
        <BaseButton variant="primary">
          <template #icon-left><ArrowLeft class="h-4 w-4" /></template>
          Back to Dashboard
        </BaseButton>
      </RouterLink>
      <RouterLink to="/components">
        <BaseButton variant="outline">Browse UI Kit</BaseButton>
      </RouterLink>
    </div>
  </div>
</template>
