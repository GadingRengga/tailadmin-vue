<script setup lang="ts">
import { RouterLink } from 'vue-router'
</script>

<template>
  <footer
    class="mt-auto border-t border-gray-200 bg-transparent px-4 py-3 text-xs text-gray-500 sm:px-6 lg:px-8 dark:border-gray-800 dark:bg-transparent dark:text-gray-400"
  >
    <div class="mx-auto flex max-w-[1440px] flex-col items-center justify-between gap-2.5 sm:flex-row">
      <p>
        &copy; {{ new Date().getFullYear() }}
        <span class="font-semibold text-gray-700 dark:text-gray-200">TailAdmin Vue</span>
      </p>

      <div class="flex flex-wrap items-center gap-4">
        <RouterLink to="/components" class="transition hover:text-brand-500">UI Kit</RouterLink>
        <RouterLink to="/trial" class="transition hover:text-brand-500">Component gallery</RouterLink>
        <RouterLink to="/forms" class="transition hover:text-brand-500">Forms</RouterLink>
      </div>
    </div>
  </footer>
</template>
