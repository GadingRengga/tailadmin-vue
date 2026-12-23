<script setup lang="ts">
import { useRouter, RouterLink } from 'vue-router'
import { User, Mail, Lock, ArrowRight } from '@lucide/vue'
import { BaseButton, BaseInput, BaseCheckbox } from '@/components/atoms'
import { useForm, rules, useAuth, useToast } from '@/composables'

const router = useRouter()
const { login } = useAuth()
const { addToast } = useToast()

const { values, errors, isSubmitting, validate } = useForm(
  {
    fullName: '',
    email: '',
    password: '',
    confirmPassword: '',
    agree: true
  },
  {
    fullName: [rules.required('Full name is required'), rules.minLength(3)],
    email: [rules.required('Email is required'), rules.email()],
    password: [rules.required('Password is required'), rules.minLength(8, 'Minimum 8 characters')],
    confirmPassword: [rules.required('Please confirm password'), rules.matchField('password', 'Passwords do not match')]
  }
)

const handleRegister = () => {
  if (!validate()) return
  isSubmitting.value = true
  setTimeout(() => {
    isSubmitting.value = false
    login(values.email, values.fullName)
    addToast('Account Created!', `Welcome to TailAdmin Vue, ${values.fullName}.`, 'success')
    router.push('/')
  }, 500)
}
</script>

<template>
  <div class="space-y-6">
    <div>
      <h1 class="text-title-sm font-semibold text-gray-800 sm:text-title-md dark:text-white/90">Create Account</h1>
      <p class="mt-1.5 text-theme-sm text-gray-500 dark:text-gray-400">
        Create a profile to explore the workspace.
      </p>
    </div>

    <form @submit.prevent="handleRegister" class="space-y-4">
      <BaseInput v-model="values.fullName" label="Full Name" placeholder="Gading Pratama" :error="errors.fullName" required>
        <template #icon-left><User class="h-4 w-4" /></template>
      </BaseInput>

      <BaseInput v-model="values.email" label="Email Address" type="email" placeholder="name@company.com" :error="errors.email" required>
        <template #icon-left><Mail class="h-4 w-4" /></template>
      </BaseInput>

      <BaseInput v-model="values.password" label="Password" type="password" placeholder="Min. 8 characters" :error="errors.password" required>
        <template #icon-left><Lock class="h-4 w-4" /></template>
      </BaseInput>

      <BaseInput
        v-model="values.confirmPassword"
        label="Confirm Password"
        type="password"
        placeholder="Repeat password"
        :error="errors.confirmPassword"
        required
      >
        <template #icon-left><Lock class="h-4 w-4" /></template>
      </BaseInput>

      <BaseCheckbox v-model="values.agree" label="I agree to the Terms of Service & Privacy Policy" />

      <BaseButton type="submit" variant="primary" size="lg" block :loading="isSubmitting" :disabled="!values.agree">
        Create Account
        <template #icon-right><ArrowRight class="h-4 w-4" /></template>
      </BaseButton>
    </form>

    <p class="text-center text-theme-sm text-gray-500 dark:text-gray-400">
      Already have an account?
      <RouterLink to="/login" class="font-medium text-brand-500 hover:text-brand-600 hover:underline">Sign In</RouterLink>
    </p>

    <p class="text-theme-xs leading-5 text-gray-500 dark:text-gray-400">Demo preview — registration does not create an account.</p>
  </div>
</template>
