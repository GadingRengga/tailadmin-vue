<script setup lang="ts">
import { ref } from 'vue'
import { useRouter, useRoute, RouterLink } from 'vue-router'
import { Mail, Lock, ArrowRight } from '@lucide/vue'
import BaseInput from '@/components/atoms/BaseInput.vue'
import BaseButton from '@/components/atoms/BaseButton.vue'
import BaseCheckbox from '@/components/atoms/BaseCheckbox.vue'
import { useToast } from '@/composables/useToast'
import { useAuth } from '@/composables/useAuth'

const router = useRouter()
const route = useRoute()
const { addToast } = useToast()
const { login } = useAuth()

const email = ref('gading@tailadmin.dev')
const password = ref('••••••••••••')
const rememberMe = ref(true)
const loading = ref(false)
const emailError = ref('')

const handleLogin = () => {
  emailError.value = ''
  if (!email.value.includes('@')) {
    emailError.value = 'Please enter a valid email address.'
    return
  }

  loading.value = true
  setTimeout(() => {
    loading.value = false
    login(email.value, email.value === 'gading@tailadmin.dev' ? 'Gading Pratama' : undefined)
    addToast('Welcome back!', `Signed in as ${email.value}.`, 'success')
    const redirect = typeof route.query.redirect === 'string' ? route.query.redirect : '/'
    router.push(redirect)
  }, 500)
}
</script>

<template>
  <div class="space-y-6">
    <div>
      <h1 class="text-title-sm font-semibold text-gray-800 sm:text-title-md dark:text-white/90">Sign In</h1>
      <p class="mt-1.5 text-theme-sm text-gray-500 dark:text-gray-400">
        Enter your email and password to sign in.
      </p>
    </div>

    <div class="grid grid-cols-2 gap-3">
      <BaseButton variant="outline" block @click="handleLogin">
        Continue with Google
      </BaseButton>
      <BaseButton variant="outline" block @click="handleLogin">
        Continue with GitHub
      </BaseButton>
    </div>

    <div class="relative flex items-center py-1">
      <div class="flex-grow border-t border-gray-200 dark:border-gray-800" />
      <span class="mx-3 shrink text-theme-sm text-gray-400">Or</span>
      <div class="flex-grow border-t border-gray-200 dark:border-gray-800" />
    </div>

    <form @submit.prevent="handleLogin" class="space-y-4">
      <BaseInput
        v-model="email"
        label="Email Address"
        type="email"
        placeholder="name@company.com"
        :error="emailError"
        required
      >
        <template #icon-left><Mail class="h-4 w-4" /></template>
      </BaseInput>

      <BaseInput
        v-model="password"
        label="Password"
        type="password"
        placeholder="Enter your password"
        required
      >
        <template #icon-left><Lock class="h-4 w-4" /></template>
      </BaseInput>

      <div class="flex items-center justify-between pt-1">
        <BaseCheckbox v-model="rememberMe" label="Keep me signed in" />
        <RouterLink to="/forgot-password" class="text-theme-sm font-medium text-brand-500 hover:text-brand-600 hover:underline dark:text-brand-400">
          Forgot password?
        </RouterLink>
      </div>

      <BaseButton type="submit" variant="primary" size="lg" block :loading="loading">
        Sign in
        <template #icon-right><ArrowRight class="h-4 w-4" /></template>
      </BaseButton>
    </form>

    <p class="text-center text-theme-sm text-gray-500 dark:text-gray-400">
      Don't have an account?
      <RouterLink to="/register" class="font-medium text-brand-500 hover:text-brand-600 hover:underline">Create one</RouterLink>
    </p>

    <p class="text-theme-xs leading-5 text-gray-500 dark:text-gray-400">Demo preview — sign-in actions are simulated.</p>
  </div>
</template>
