<script setup lang="ts">
import { Printer, Download, Sparkles } from '@lucide/vue'
import { BaseBadge, BaseButton } from '@/components/atoms'
import { BaseCard } from '@/components/molecules'
import { downloadCsv } from '@/utils/exportCsv'
import { useToast } from '@/composables'

const { addToast } = useToast()

const items = [
  { id: 1, description: 'TailAdmin Vue Enterprise License', qty: 1, unitPrice: 499, total: 499 },
  { id: 2, description: 'Atomic Design System Pro Kit', qty: 2, unitPrice: 149, total: 298 },
  { id: 3, description: 'Priority Technical Onboarding (4 hrs)', qty: 1, unitPrice: 200, total: 200 }
]

const subtotal = items.reduce((sum, i) => sum + i.total, 0)
const tax = Math.round(subtotal * 0.11)
const grandTotal = subtotal + tax

const handlePrint = () => window.print()

const handleExport = () => {
  downloadCsv(
    'invoice-INV-2026-0042.csv',
    [
      { key: 'description', label: 'Description' },
      { key: 'qty', label: 'Qty' },
      { key: 'unitPrice', label: 'Unit Price ($)' },
      { key: 'total', label: 'Total ($)' }
    ],
    items
  )
  addToast('Exported!', 'Invoice line items exported to CSV.', 'success')
}
</script>

<template>
  <div class="space-y-6">
    <div class="flex flex-wrap items-center justify-between gap-4 print:hidden">
      <div>
        <h1 class="text-2xl font-bold tracking-tight text-gray-900 dark:text-white">Invoice Preview</h1>
        <p class="mt-1 text-sm text-gray-500 dark:text-gray-400">
          Review line items, totals, and payment details before printing.
        </p>
      </div>

      <div class="flex items-center gap-2.5">
        <BaseButton variant="outline" size="sm" @click="handleExport">
          <template #icon-left><Download class="h-4 w-4" /></template>
          Export CSV
        </BaseButton>
        <BaseButton variant="primary" size="sm" @click="handlePrint">
          <template #icon-left><Printer class="h-4 w-4" /></template>
          Print Invoice
        </BaseButton>
      </div>
    </div>

    <BaseCard class="mx-auto max-w-4xl">
      <div class="space-y-8">
        <!-- Invoice Header -->
        <div class="flex flex-wrap items-start justify-between gap-6 border-b border-gray-200 pb-6 dark:border-gray-800">
          <div class="flex items-center gap-3">
            <div class="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-500 text-white">
              <Sparkles class="h-5 w-5" />
            </div>
            <div>
              <h2 class="text-lg font-bold text-gray-900 dark:text-white">TailAdmin Vue Inc.</h2>
              <p class="text-xs text-gray-500 dark:text-gray-400">Jakarta Selatan, Indonesia · billing@tailadmin.dev</p>
            </div>
          </div>

          <div class="text-left sm:text-right">
            <BaseBadge variant="success" dot>Paid</BaseBadge>
            <p class="mt-2 text-lg font-bold text-gray-900 dark:text-white">INV-2026-0042</p>
            <p class="text-xs text-gray-500 dark:text-gray-400">Issued: Nov 24, 2026</p>
          </div>
        </div>

        <!-- Bill To -->
        <div class="grid gap-6 sm:grid-cols-2 text-sm">
          <div>
            <p class="text-xs font-semibold uppercase tracking-wider text-gray-400">Billed To</p>
            <p class="mt-1.5 font-semibold text-gray-900 dark:text-white">Gading Digital Studio</p>
            <p class="text-xs text-gray-500 dark:text-gray-400">Attn: Gading Pratama</p>
            <p class="text-xs text-gray-500 dark:text-gray-400">gading@tailadmin.dev</p>
          </div>
          <div class="sm:text-right">
            <p class="text-xs font-semibold uppercase tracking-wider text-gray-400">Payment Method</p>
            <p class="mt-1.5 font-semibold text-gray-900 dark:text-white">Visa Corporate •••• 4242</p>
            <p class="text-xs text-gray-500 dark:text-gray-400">Due Date: Dec 08, 2026</p>
          </div>
        </div>

        <!-- Line Items -->
        <div class="overflow-x-auto rounded-xl border border-gray-200 dark:border-gray-800">
          <table class="w-full text-left text-sm">
            <thead class="bg-gray-50 text-xs font-semibold uppercase text-gray-500 dark:bg-gray-800/50 dark:text-gray-400">
              <tr>
                <th class="px-4 py-3">Description</th>
                <th class="px-4 py-3 text-center">Qty</th>
                <th class="px-4 py-3 text-right">Unit Price</th>
                <th class="px-4 py-3 text-right">Amount</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-gray-100 dark:divide-gray-800">
              <tr v-for="item in items" :key="item.id">
                <td class="px-4 py-3.5 font-medium text-gray-900 dark:text-white">{{ item.description }}</td>
                <td class="px-4 py-3.5 text-center text-gray-600 dark:text-gray-300">{{ item.qty }}</td>
                <td class="px-4 py-3.5 text-right text-gray-600 dark:text-gray-300">${{ item.unitPrice.toFixed(2) }}</td>
                <td class="px-4 py-3.5 text-right font-semibold text-gray-900 dark:text-white">${{ item.total.toFixed(2) }}</td>
              </tr>
            </tbody>
          </table>
        </div>

        <!-- Totals -->
        <div class="flex justify-end">
          <div class="w-full max-w-xs space-y-2 text-sm">
            <div class="flex justify-between text-gray-500 dark:text-gray-400">
              <span>Subtotal</span>
              <span>${{ subtotal.toFixed(2) }}</span>
            </div>
            <div class="flex justify-between text-gray-500 dark:text-gray-400">
              <span>VAT (11%)</span>
              <span>${{ tax.toFixed(2) }}</span>
            </div>
            <div class="flex justify-between border-t border-gray-200 pt-2.5 text-base font-bold text-gray-900 dark:border-gray-800 dark:text-white">
              <span>Total Paid</span>
              <span class="text-brand-500">${{ grandTotal.toFixed(2) }}</span>
            </div>
          </div>
        </div>
      </div>
    </BaseCard>
  </div>
</template>
