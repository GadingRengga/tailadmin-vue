<script setup lang="ts">
import { ref, computed, watch } from 'vue'
import { useRoute, RouterLink } from 'vue-router'
import { ChevronRight, Home } from '@lucide/vue'
import AppSidebar from '@/components/organisms/AppSidebar.vue'
import AppHeader from '@/components/organisms/AppHeader.vue'
import AppFooter from '@/components/organisms/AppFooter.vue'
import ToastContainer from '@/components/molecules/ToastContainer.vue'
import ConfirmDialog from '@/components/molecules/ConfirmDialog.vue'

const SIDEBAR_KEY = 'tailadmin-sidebar-collapsed'

const route = useRoute()
const sidebarCollapsed = ref(false)

try {
  sidebarCollapsed.value = localStorage.getItem(SIDEBAR_KEY) === 'true'
} catch {
  // Use the default when storage is unavailable.
}

const mobileOpen = ref(false)

watch(sidebarCollapsed, (val) => {
  try {
    localStorage.setItem(SIDEBAR_KEY, String(val))
  } catch {
    // ignore
  }
})

const pageTitle = computed(() => (typeof route.meta.title === 'string' ? route.meta.title : ''))
const showBreadcrumb = computed(() => route.path !== '/' && Boolean(pageTitle.value))
</script>

<template>
  <div class="flex min-h-dvh w-full overflow-x-clip bg-gray-50 dark:bg-gray-900">
    <AppSidebar
      v-model:collapsed="sidebarCollapsed"
      v-model:mobileOpen="mobileOpen"
    />

    <div class="flex min-w-0 flex-1 flex-col">
      <AppHeader
        class="print:hidden"
        :sidebar-collapsed="sidebarCollapsed"
        @toggle-mobile="mobileOpen = !mobileOpen"
        @toggle-collapse="sidebarCollapsed = !sidebarCollapsed"
      />

      <main class="flex-1 px-4 py-5 sm:px-6 sm:py-6 lg:px-8 print:p-0">
        <div class="mx-auto w-full max-w-[1440px]">
          <!-- Responsive Breadcrumb Bar on sub-pages -->
          <nav
            v-if="showBreadcrumb"
            aria-label="Breadcrumb"
            class="mb-5 flex items-center gap-1.5 text-sm font-medium text-gray-500 dark:text-gray-400 print:hidden"
          >
            <RouterLink to="/" class="inline-flex items-center gap-1 transition hover:text-brand-500">
              <Home class="h-3.5 w-3.5" />
              <span>Dashboard</span>
            </RouterLink>
            <ChevronRight class="h-3.5 w-3.5 text-gray-400" />
            <span class="truncate text-gray-800 dark:text-gray-200">{{ pageTitle }}</span>
          </nav>

          <slot />
        </div>
      </main>

      <AppFooter class="print:hidden" />
    </div>

    <ToastContainer />
    <ConfirmDialog />
  </div>
</template>
