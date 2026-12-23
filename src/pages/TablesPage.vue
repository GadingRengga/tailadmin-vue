<script setup lang="ts">
import { ref } from 'vue'
import DataTable, { type TableColumn } from '@/components/organisms/DataTable.vue'
import BaseBadge from '@/components/atoms/BaseBadge.vue'
import BaseAvatar from '@/components/atoms/BaseAvatar.vue'
import BaseButton from '@/components/atoms/BaseButton.vue'
import { Download } from '@lucide/vue'
import { useToast } from '@/composables/useToast'
import { downloadCsv } from '@/utils/exportCsv'

const { addToast } = useToast()

const columns: TableColumn[] = [
  { key: 'name', label: 'Member', sortable: true },
  { key: 'role', label: 'Role', sortable: true },
  { key: 'department', label: 'Department', sortable: true },
  { key: 'status', label: 'Status', sortable: true },
  { key: 'joined', label: 'Joined Date', sortable: true, sortType: 'date', align: 'right' }
]

const members = ref([
  { id: 1, name: 'Gading Pratama', email: 'gading@tailadmin.dev', role: 'Product Lead', department: 'Engineering', status: 'Active', joined: '2025-01-12' },
  { id: 2, name: 'Alya Putri', email: 'alya@tailadmin.dev', role: 'Design Lead', department: 'Design', status: 'Active', joined: '2025-02-04' },
  { id: 3, name: 'Rizky Akbar', email: 'rizky@tailadmin.dev', role: 'Frontend Engineer', department: 'Engineering', status: 'Active', joined: '2025-03-19' },
  { id: 4, name: 'Nadia Kusuma', email: 'nadia@tailadmin.dev', role: 'Security Architect', department: 'Infrastructure', status: 'On Leave', joined: '2025-04-08' },
  { id: 5, name: 'Budi Santoso', email: 'budi@tailadmin.dev', role: 'QA Engineer', department: 'Quality', status: 'Active', joined: '2025-05-21' },
  { id: 6, name: 'Citra Dewi', email: 'citra@tailadmin.dev', role: 'Product Manager', department: 'Product', status: 'Active', joined: '2025-06-15' },
  { id: 7, name: 'Dimas Pratama', email: 'dimas@tailadmin.dev', role: 'Backend Engineer', department: 'Engineering', status: 'Inactive', joined: '2025-07-30' },
  { id: 8, name: 'Sari Wulandari', email: 'sari@tailadmin.dev', role: 'UX Researcher', department: 'Design', status: 'Active', joined: '2025-08-11' }
])

const statusVariant = (s: string) => {
  if (s === 'Active') return 'success'
  if (s === 'On Leave') return 'warning'
  return 'neutral'
}
</script>

<template>
  <div class="space-y-6">
    <div>
      <h1 class="text-2xl font-bold tracking-tight text-gray-900 dark:text-white">Data Tables</h1>
      <p class="mt-1 text-sm text-gray-500 dark:text-gray-400">
        Enterprise data table with live search, column sorting, multi-row selection, and pagination.
      </p>
    </div>

    <DataTable :columns="columns" :rows="members" :page-size="5">
      <template #toolbar>
        <BaseButton
          variant="outline"
          size="sm"
          @click="
            downloadCsv('team-members.csv', columns, members);
            addToast('Exported!', 'team-members.csv downloaded.', 'success')
          "
        >
          <template #icon-left><Download class="h-4 w-4" /></template>
          Export CSV
        </BaseButton>
      </template>

      <template #cell-name="{ row }">
        <div class="flex items-center gap-3">
          <BaseAvatar :name="row.name" size="sm" />
          <div>
            <p class="font-semibold text-gray-900 dark:text-white">{{ row.name }}</p>
            <p class="text-xs text-gray-400">{{ row.email }}</p>
          </div>
        </div>
      </template>

      <template #cell-joined="{ value }">
        {{ new Date(`${value}T00:00:00`).toLocaleDateString('en-US', { month: 'short', day: '2-digit', year: 'numeric' }) }}
      </template>

      <template #cell-status="{ value }">
        <BaseBadge :variant="statusVariant(value)" dot>{{ value }}</BaseBadge>
      </template>
    </DataTable>
  </div>
</template>
