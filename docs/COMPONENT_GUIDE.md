# Panduan penggunaan komponen

Baca [design system](DESIGN_SYSTEM.md) untuk gaya dan [arsitektur](ARCHITECTURE.md) untuk penempatan logika. Contoh berikut memakai API existing; teks ilustrasi pada fitur baru tetap perlu dimasukkan ke dictionary EN/ID jika fitur tersebut diterjemahkan.

## Cara memilih komponen

| Kebutuhan | Komponen |
| --- | --- |
| Aksi, input dasar, status | `BaseButton`, `BaseInput`, `BaseTextarea`, `BaseBadge`. |
| Pilihan dan pengaturan | `BaseSelect`, `BaseCheckbox`, `BaseRadioGroup`, `BaseSwitch`. |
| Tanggal, rentang, jam | `BaseDatePicker`, `BaseDateRangePicker`, `BaseTimePicker`. |
| Container dan navigasi isi | `BaseCard`, `BaseTabs`, `BaseAccordion`, `StatCard`. |
| Bantuan dan pesan | `BaseTooltip`, `BaseAlert`, `BaseEmptyState`, toast melalui `useToast`. |
| Menu aksi | `BaseDropdown`; gunakan `BasePopover` untuk isi interaktif yang lebih bebas. |
| Dialog atau panel samping | `BaseModal`, `BaseDrawer`; konfirmasi global melalui `useConfirm`. |
| Tabel dan pagination | `DataTable`; `BasePagination` jika pagination dikelola di luar tabel. |
| Form bertahap | `FormWizard`. |
| File, HTML, dan gambar | `BaseFileUpload`, `RichTextEditor`, `ImageLightbox`. |
| Data workspace | `KanbanBoard`, `GanttChart`, `CalendarView`, `TreeView`. |
| Avatar dan indikator | `BaseAvatar`, `AvatarGroup`, `BaseProgress`, `BaseRangeSlider`, `BaseSkeleton`, `BaseSpinner`, `BaseOtpInput`, `BaseTagInput`, `BaseTimeline`. |

Lihat `KitchenSinkPage.vue` (`/trial`), `FormElementsPage.vue`, dan `UiComponentsPage.vue` untuk komposisi aktual. Baca `defineProps`, `defineEmits`, slot, dan tipe komponen sebelum menggunakan opsi yang tidak dijelaskan di sini.

## Import dan kontrak dasar

```ts
import { BaseButton, BaseInput, BaseTooltip } from '@/components/atoms'
import { BaseCard, BaseModal, BaseSelect } from '@/components/molecules'
import { DataTable, type TableColumn } from '@/components/organisms'
import { useForm, rules, useToast } from '@/composables'
```

- `BaseButton`: varian `primary | secondary | outline | ghost | danger | success`; ukuran `xs | sm | md | lg`; props `type`, `disabled`, `loading`, `block`, `rounded`. Slot `icon-left`, default, dan `icon-right`. Default `type="button"`; submit form perlu `type="submit"`.
- `BaseInput`: `v-model` menghasilkan string meskipun prop `modelValue` menerima string/number. Konversikan angka di pemilik form bila diperlukan. Mendukung `label`, `type`, `placeholder`, `hint`, `error`, `disabled`, `required`, `clearable`, dan slot ikon.
- `BaseTextarea`: `v-model` string; gunakan prop `maxLength` untuk penghitung karakter bawaan.
- `BaseCheckbox` dan `BaseSwitch`: `v-model` boolean. `BaseRadioGroup` menerima nilai string/number dan opsi `{ label, value, description? }`.
- `BaseBadge`: `primary | success | warning | danger | info | neutral`; ukuran `sm | md`; opsi `dot` dan `pill`. Gunakan `danger`, bukan `error`, pada API komponen.
- `BaseCard`: `title`, `subtitle`, `padding`, `hoverable`, `bordered`; slot default, `header`, `actions`, `footer`. Header/footer bukan props string yang merender HTML.

## Form dan validasi

`useForm` tidak mengirim request atau mengubah `isSubmitting` secara otomatis. Gunakan `try/finally` pada alur async nyata dan tampilkan sukses hanya setelah respons berhasil. Validasi browser dan validasi client tidak menggantikan validasi server.

Contoh form lokal untuk memeriksa nilai, tanpa mengklaim penyimpanan server:

```vue
<script setup lang="ts">
import { BaseButton, BaseInput } from '@/components/atoms'
import { BaseCard } from '@/components/molecules'
import { useForm, rules, useToast } from '@/composables'

const { values, errors, validate } = useForm(
  { email: '' },
  { email: [rules.required(), rules.email()] }
)
const { addToast } = useToast()

const review = () => {
  if (!validate()) return
  addToast('Valid email', values.email, 'info')
}
</script>

<template>
  <BaseCard title="Email">
    <form class="space-y-4" @submit.prevent="review">
      <BaseInput
        v-model="values.email"
        label="Email"
        type="email"
        autocomplete="email"
        :error="errors.email"
        required
      />
      <BaseButton type="submit">Review</BaseButton>
    </form>
  </BaseCard>
</template>
```

Rules yang tersedia: `required(message?)`, `email(message?)`, `minLength(min, message?)`, dan `matchField(field, message?)`. `rules.required()` tidak menolak boolean `false`; persetujuan checkbox harus diperiksa eksplisit atau melalui validator yang sesuai.

## Select dan picker

`BaseSelect` memakai opsi `{ label, value, description? }`; `value` hanya string/number. Single select menggunakan string/number/null; multiple select menggunakan array string/number. Clear single menghasilkan `null`, clear multiple menghasilkan `[]`. Model harus mengizinkan nilai kosong tersebut.

```vue
<script setup lang="ts">
import { ref } from 'vue'
import {
  BaseSelect,
  BaseDatePicker,
  BaseDateRangePicker,
  BaseTimePicker,
  type DateRange,
  type SelectOption
} from '@/components/molecules'

const role = ref<string | number | null>(null)
const tags = ref<(string | number)[]>([])
const options: SelectOption[] = [
  { label: 'Design', value: 'design' },
  { label: 'Engineering', value: 'engineering' }
]
const date = ref('')
const range = ref<DateRange>({ start: '', end: '' })
const time = ref('09:00')
</script>

<template>
  <div class="grid gap-4 sm:grid-cols-2">
    <BaseSelect v-model="role" label="Role" :options="options" />
    <BaseSelect v-model="tags" label="Tags" :options="options" multiple />
    <BaseDatePicker v-model="date" label="Date" />
    <BaseDateRangePicker v-model="range" label="Date range" />
    <BaseTimePicker v-model="time" label="Time" :use24h="false" />
  </div>
</template>
```

Tanggal disimpan sebagai string `YYYY-MM-DD`, bukan `Date`. Rentang adalah `{ start, end }`. Jam tetap disimpan sebagai `HH:mm` 24 jam meskipun tampilan memakai AM/PM. Jangan mengubah kontrak penyimpanan hanya untuk memformat tampilan.

## Tooltip, dropdown, dan popover

Tooltip tidak menerima prop `label`; gunakan `text` dan `position="top|bottom|left|right"`. ID yang diekspos slot disambungkan ke kontrol fokus, bukan ke ikon dekoratif.

```vue
<script setup lang="ts">
import { ref } from 'vue'
import { Pencil } from '@lucide/vue'
import { BaseButton, BaseTooltip } from '@/components/atoms'
import { BaseDropdown, BaseModal, BasePopover, type DropdownItem } from '@/components/molecules'

const showDetails = ref(false)
const items: DropdownItem[] = [{ id: 'details', label: 'View details' }]
const handleAction = (id: string) => {
  if (id === 'details') showDetails.value = true
}
</script>

<template>
  <div class="flex items-center gap-2">
    <BaseTooltip v-slot="{ tooltipId }" text="Edit" position="bottom">
      <BaseButton
        variant="outline"
        :aria-describedby="tooltipId"
        aria-label="Edit"
        @click="showDetails = true"
      >
        <Pencil class="h-4 w-4" aria-hidden="true" />
      </BaseButton>
    </BaseTooltip>
    <BaseDropdown :items="items" @select="handleAction" />
    <BasePopover title="Help">
      <template #trigger="{ triggerProps }">
        <BaseButton v-bind="triggerProps" variant="outline">Help</BaseButton>
      </template>
      <p>Choose an action to continue.</p>
    </BasePopover>
  </div>
  <BaseModal v-model="showDetails" title="Details">
    <p class="text-theme-sm text-gray-600 dark:text-gray-400">Selected item details.</p>
  </BaseModal>
</template>
```

`BaseDropdown` menerima `items` dan `align="left|right"`; `select` mengirim **ID string**, bukan object item. Item memakai `{ id, label, danger?, divider? }`. Untuk trigger kustom, pakai slot `trigger`, sebuah tombol native/`BaseButton`, dan `v-bind="triggerProps"`. Wrapper dropdown/popover sudah menangani klik; jangan memasang handler toggle kedua yang membalik state dua kali.

## Modal, drawer, dan konfirmasi

- `BaseModal`: `v-model` boolean, `title`, `subtitle`, `size="sm|md|lg|xl"`, dan `closeOnBackdrop` (default `true`).
- `BaseDrawer`: `v-model` boolean, `title`, `subtitle`, `position="right|left"`, `width` berupa kelas seperti `max-w-md`.
- Keduanya memiliki slot default dan `footer`; `BaseModal` juga menyediakan slot `header`.
- `closeOnBackdrop="false"` harus berupa binding boolean `:close-on-backdrop="false"`. Opsi itu tidak mematikan Escape.
- Pertahankan helper overlay serta tombol close aksesibel. Jangan menggandakan host global atau memaksa focus dengan timeout baru.

Contoh konfirmasi untuk data demo proyek, pada halaman di dalam `AdminLayout`:

```ts
import { useConfirm, useProjects, useToast } from '@/composables'

const { confirm } = useConfirm()
const { deleteProject } = useProjects()
const { addToast } = useToast()

const removeProject = async (id: string) => {
  const accepted = await confirm({
    title: 'Delete project?',
    message: 'This removes the project from the current demo session.',
    confirmText: 'Delete',
    cancelText: 'Cancel',
    variant: 'danger'
  })

  if (!accepted) return
  deleteProject(id)
  addToast('Project removed', undefined, 'success')
}
```

Pada integrasi API, ganti operasi demo tersebut dengan request yang ditunggu penyelesaiannya dan tangani kegagalan. `useConfirm` memerlukan `ConfirmDialog` yang sudah terpasang pada layout admin.

## DataTable dan filter

```vue
<script setup lang="ts">
import { ref } from 'vue'
import { BaseBadge } from '@/components/atoms'
import { DataTable, type TableColumn } from '@/components/organisms'

const selected = ref<(string | number)[]>([])
const rows = ref([
  { id: 'project-1', name: 'Website redesign', status: 'Active' }
])
const columns: TableColumn[] = [
  { key: 'name', label: 'Project', sortable: true },
  { key: 'status', label: 'Status', sortable: true }
]
</script>

<template>
  <DataTable
    v-model:selected="selected"
    :columns="columns"
    :rows="rows"
    :page-size="10"
  >
    <template #cell-status="{ value }">
      <BaseBadge variant="primary">{{ value }}</BaseBadge>
    </template>
  </DataTable>
</template>
```

- Setiap row harus memiliki `id` unik dan stabil (string/number). Selection berisi ID, bukan row object atau indeks.
- Props utama: `columns`, `rows`, `searchable`, `selectable`, `activeFilterKeys`, `pageSize`, `selected`. Gunakan `:selectable="false"` untuk tabel tanpa checkbox.
- Kolom: `key`, `label`, `sortable?`, `sortType?: 'text' | 'number' | 'date'`, `sortValue?`, `align?: 'left' | 'center' | 'right'`.
- Slot `cell-<key>` menerima `{ row, value }`; slot `toolbar` untuk aksi tambahan.
- Slot `filter-<key>` menerima `{ close }`. Pemilik halaman mengelola nilai filter dan rows hasil filter. `activeFilterKeys` hanya menandai kolom berfilter; prop ini tidak menjalankan filter domain.
- Pencarian, sorting, density, visibility kolom, dan pagination bawaan berjalan di client. Tidak ada kontrak pagination server/total remote pada komponen saat ini.
- Pencarian internal tidak diekspos sebagai `v-model:search` atau event hasil filter. Ringkasan/ekspor eksternal harus menjelaskan cakupannya; jangan mengklaim mengikuti search internal jika belum tersambung.
- `BasePagination` standalone menggunakan `v-model:page` dan `totalPages`, bukan `v-model` biasa. Jangan menambahkan paginator kedua di bawah `DataTable` tanpa kebutuhan khusus.

## Tabs, wizard, dan komponen domain

| Komponen | Kontrak penting |
| --- | --- |
| `BaseTabs` | `v-model` ID string; `tabs: TabItem[]`; varian `underline`, `pill`, `bordered`, `vertical`; slot default tanpa scoped props. Isi tab dirender pemanggil berdasarkan nilai `v-model` miliknya. |
| `FormWizard` | `v-model:current-step` angka berbasis nol; `steps: WizardStep[]`; slot `step-0`, `step-1`, dst.; event `complete`. `beforeNext(stepIndex)` dapat mengembalikan boolean/Promise untuk validasi sebelum maju. |
| `KanbanBoard` | `v-model` berupa `KanbanTask[]`, bukan object kolom. Opsi kolom melalui `columns: KanbanColumn[]`. |
| `GanttChart` | `v-model` berupa `GanttTask[]`; timeline demo memakai `startDay` dan `duration`, bukan tanggal ISO. |
| `CalendarView` | `v-model` berupa `CalendarEvent[]`; field tanggal `YYYY-MM-DD`, jam string, kategori sesuai union tipe. |
| `TreeView` | `nodes: TreeNode[]`, `selectedId`, dan event `select` yang mengirim node. Tidak menggunakan `v-model` selection. |
| `RichTextEditor` | `v-model` string HTML; tetap sanitasi HTML pada jalur render/persistensi yang sesuai. |
| `BaseFileUpload` | Event `change` mengirim `File[]`; bukan `v-model` atau hasil upload server. Props pembatas: `accept`, `multiple`, `maxSizeMB`, `maxFiles`; progress default simulasi. |

Import tipe domain dari barrel organisms, lalu baca definisinya sebelum memetakan respons API. Jangan menyamakan model proyek, task Kanban, task Gantt, dan event kalender hanya karena semuanya menampilkan judul/status.

## Sebelum menyelesaikan perubahan

Periksa model kosong, label/hint/error, status disabled/loading, nama event, slot props, ID stabil, penggunaan EN/ID, dan pasangan dark mode. Untuk overlay, tinjau klik luar, Escape, urutan fokus, serta posisi popup di viewport kecil. Ikuti batas pemeriksaan pada [AGENTS.md](../AGENTS.md); contoh dokumentasi ini bukan instruksi menjalankan test suite atau build.
