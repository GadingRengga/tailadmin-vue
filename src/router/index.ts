import { createRouter, createWebHistory } from 'vue-router'
import { useAuth } from '@/composables/useAuth'

const APP_NAME = import.meta.env.VITE_APP_NAME || 'TailAdmin Vue'

const router = createRouter({
  history: createWebHistory(),
  scrollBehavior() {
    return { top: 0 }
  },
  routes: [
    {
      path: '/',
      name: 'dashboard',
      meta: { title: 'Dashboard', requiresAuth: true },
      component: () => import('@/pages/DashboardPage.vue')
    },
    {
      path: '/projects',
      name: 'projects',
      meta: { title: 'Projects', requiresAuth: true },
      component: () => import('@/pages/projects/ProjectsListPage.vue')
    },
    {
      path: '/projects/create',
      name: 'projects-create',
      meta: { title: 'Create Project', requiresAuth: true },
      component: () => import('@/pages/projects/ProjectCreatePage.vue')
    },
    {
      path: '/projects/:id',
      name: 'projects-detail',
      meta: { title: 'Project Detail', requiresAuth: true },
      component: () => import('@/pages/projects/ProjectDetailPage.vue')
    },
    {
      path: '/login',
      name: 'login',
      meta: { title: 'Sign In', layout: 'auth', guestOnly: false },
      component: () => import('@/pages/LoginPage.vue')
    },
    {
      path: '/register',
      name: 'register',
      meta: { title: 'Sign Up', layout: 'auth' },
      component: () => import('@/pages/RegisterPage.vue')
    },
    {
      path: '/forgot-password',
      name: 'forgot-password',
      meta: { title: 'Reset Password', layout: 'auth' },
      component: () => import('@/pages/ForgotPasswordPage.vue')
    },
    {
      path: '/forms',
      name: 'forms',
      meta: { title: 'Form Elements', requiresAuth: true },
      component: () => import('@/pages/FormElementsPage.vue')
    },
    {
      path: '/wizard',
      name: 'wizard',
      meta: { title: 'Form Wizard', requiresAuth: true },
      component: () => import('@/pages/FormWizardPage.vue')
    },
    {
      path: '/kanban',
      name: 'kanban',
      meta: { title: 'Kanban Board', requiresAuth: true },
      component: () => import('@/pages/KanbanPage.vue')
    },
    {
      path: '/gantt',
      name: 'gantt',
      meta: { title: 'Gantt Chart', requiresAuth: true },
      component: () => import('@/pages/GanttPage.vue')
    },
    {
      path: '/calendar',
      name: 'calendar',
      meta: { title: 'Calendar', requiresAuth: true },
      component: () => import('@/pages/CalendarPage.vue')
    },
    {
      path: '/tables',
      name: 'tables',
      meta: { title: 'Data Tables', requiresAuth: true },
      component: () => import('@/pages/TablesPage.vue')
    },
    {
      path: '/components',
      name: 'components',
      meta: { title: 'UI Components', requiresAuth: true },
      component: () => import('@/pages/UiComponentsPage.vue')
    },
    {
      path: '/trial',
      name: 'trial',
      meta: { title: 'Component gallery', requiresAuth: true },
      component: () => import('@/pages/KitchenSinkPage.vue')
    },
    {
      path: '/settings',
      name: 'settings',
      meta: { title: 'Profile & Settings', requiresAuth: true },
      component: () => import('@/pages/ProfileSettingsPage.vue')
    },
    {
      path: '/invoice',
      name: 'invoice',
      meta: { title: 'Invoice Preview', requiresAuth: true },
      component: () => import('@/pages/InvoicePage.vue')
    },
    {
      path: '/:pathMatch(.*)*',
      name: 'not-found',
      meta: { title: 'Page Not Found', layout: 'auth' },
      component: () => import('@/pages/NotFoundPage.vue')
    }
  ]
})

router.beforeEach((to) => {
  const { isAuthenticated } = useAuth()

  if (to.meta.title) {
    document.title = `${to.meta.title} — ${APP_NAME}`
  }

  if (to.meta.requiresAuth && !isAuthenticated.value) {
    return { name: 'login', query: { redirect: to.fullPath } }
  }
})

export default router
