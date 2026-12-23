<script setup lang="ts">
import { ref } from 'vue'
import { RouterLink } from 'vue-router'
import { Mail, ArrowLeft, CheckCircle2 } from '@lucide/vue'
import { BaseButton, BaseInput } from '@/components/atoms'
import { BaseAlert } from '@/components/molecules'
import { useForm, rules } from '@/composables'

const sent = ref(false)

const { values, errors, isSubmitting, validate } = useForm(
  { email: '' },
  { email: [rules.required('Email is required'), rules.email()] }
)

const handleReset = () => {
  if (!validate()) return
  isSubmitting.value = true
  setTimeout(() => {
    isSubmitting.value = false
    sent.value = true
  }, 450)
}
</script>

<template>
  <div class="space-y-6">
    <div>
      <h1 class="text-title-sm font-semibold text-gray-800 sm:text-title-md dark:text-white/90">Reset Password</h1>
      <p class="mt-1.5 text-theme-sm text-gray-500 dark:text-gray-400">
        Enter the email linked to your account and we'll send a reset link.
      </p>
    </div>

    <BaseAlert
      v-if="sent"
      variant="success"
      title="Demo Reset Complete"
      :description="`Password recovery preview for ${values.email}. No email was sent.`"
    />

    <form v-else @submit.prevent="handleReset" class="space-y-4">
      <BaseInput
        v-model="values.email"
        label="Email Address"
        type="email"
        placeholder="name@company.com"
        :error="errors.email"
        required
      >
        <template #icon-left><Mail class="h-4 w-4" /></template>
      </BaseInput>

      <BaseButton type="submit" variant="primary" size="lg" block :loading="isSubmitting">
        Send Reset Link
      </BaseButton>
    </form>

    <div v-if="sent" class="flex items-center gap-2 text-theme-xs text-success-600 dark:text-success-400">
      <CheckCircle2 class="h-4 w-4" /> The demo request has been completed.
    </div>

    <RouterLink
      to="/login"
      class="inline-flex items-center gap-1.5 text-theme-sm font-medium text-gray-600 hover:text-brand-500 dark:text-gray-400"
    >
      <ArrowLeft class="h-4 w-4" /> Back to Sign In
    </RouterLink>

    <p class="text-theme-xs leading-5 text-gray-500 dark:text-gray-400">Demo preview — password recovery does not send an email.</p>
  </div>
</template>
