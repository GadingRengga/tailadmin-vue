# TailAdmin x Vue 3 — Atomic Design Starter Kit

Starter kit dashboard admin modern siap pakai yang dibangun dengan **Vue 3**, **TypeScript**, **Vite**, **Tailwind CSS v4**, dan arsitektur **Atomic Design** bergaya **TailAdmin v2**.

---

## Tech Stack

| Teknologi | Versi / Keterangan |
| :--- | :--- |
| **Framework** | Vue 3 (`<script setup lang="ts">`) |
| **Language** | TypeScript (strict mode) |
| **Build Tool** | Vite 8 + `@vitejs/plugin-vue` |
| **Styling** | Tailwind CSS v4 (`@tailwindcss/vite`) + TailAdmin v2 Tokens (`Outfit` font) |
| **Routing** | Vue Router 5 (lazy-loaded routes, auth guard, dynamic `document.title`) |
| **Icons** | `@lucide/vue` |
| **Testing** | Vitest + `@vue/test-utils` + `happy-dom` |
| **Lint & Format** | ESLint 9 (`eslint-plugin-vue` + `typescript-eslint`) + Prettier + GitHub Actions CI |

---

## Fitur Utama

- **Arsitektur Atomic Design Ketat**: `atoms`, `molecules`, `organisms`, `templates`, dan `pages` lengkap dengan **barrel exports** (`index.ts`).
- **Desain TailAdmin v2**: Font **Outfit**, palet `brand-*` & `gray-*` khas TailAdmin v2, elevation shadow (`shadow-theme-xs` s.d. `lg`), sidebar collapsible (`290px` / `90px`), topbar `72px`, breadcrumb otomatis, dan footer responsif.
- **Live Theme Customizer Drawer**: Ganti **Light / Dark Mode**, **5 Brand Accent Color** (*TailAdmin Blue, Emerald, Violet, Rose, Amber*), dan **Bahasa** secara real-time dengan persistensi `localStorage`.
- **Multi-Language (`EN` / `ID`)**: Tombol switch bahasa langsung di Topbar melalui composable `useI18n`.
- **Command Palette (`⌘K` / `Ctrl+K`)**: Navigasi cepat ke semua halaman, toggle dark mode, atau sign out langsung dari keyboard.
- **Auth State & Route Guards**: Composable `useAuth` dengan sesi persisten, proteksi `meta.requiresAuth`, `?redirect=...`, serta halaman `Login`, `Register`, `Forgot Password`, dan `404 Not Found`.
- **Client-Side Form Validation**: Composable `useForm` + built-in rules (`required`, `email`, `minLength`, `matchField`).
- **Interactive Charts & Real CSV Export**: Grafik SVG Area interaktif (`AnalyticsChart`) dan fungsi `downloadCsv()` langsung di browser.
- **Halaman Trial All-in-One (`/trial`)**: Satu halaman *Kitchen Sink* yang memanggil seluruh komponen untuk uji coba cepat.

---

## Quick Start

```bash
# 1. Masuk ke folder project
cd tailadmin-vue-starter

# 2. Salin environment variable contoh
cp .env.example .env

# 3. Install dependencies
npm install

# 4. Jalankan development server
npm run dev
```

### Perintah NPM

| Perintah | Fungsi |
| :--- | :--- |
| `npm run dev` | Menjalankan Vite dev server dengan HMR |
| `npm run build` | Menjalankan `vue-tsc --noEmit` lalu build production ke `dist/` |
| `npm run preview` | Preview hasil build production secara lokal |
| `npm run typecheck` | Mengecek error TypeScript tanpa menghasilkan file output |
| `npm run lint` | Menjalankan ESLint untuk memeriksa kualitas kode Vue & TypeScript |
| `npm run test` | Menjalankan seluruh unit test Vitest sekali jalan |
| `npm run test:watch` | Menjalankan Vitest dalam mode watch interaktif |
| `npm run format` | Memformat seluruh file `src/**/*.{ts,vue,css}` dengan Prettier |

---

## Struktur Folder

```text
tailadmin-vue-starter/
├── public/
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── atoms/                 # 15 komponen dasar + index.ts
│   │   ├── molecules/             # 21 komponen gabungan + index.ts
│   │   ├── organisms/             # 13 komponen kompleks & layout parts + index.ts
│   │   ├── templates/             # AdminLayout.vue, AuthLayout.vue + index.ts
│   │   └── __tests__/             # Unit test Vitest (starter-kit.spec.ts)
│   ├── composables/               # useAuth, useConfirm, useForm, useI18n, useTheme, useToast + index.ts
│   ├── pages/                     # 14 halaman siap pakai
│   ├── router/                    # Vue Router + auth guard + dynamic title
│   ├── utils/                     # exportCsv.ts
│   ├── App.vue                    # Dynamic layout wrapper
│   ├── main.ts                    # App entry point
│   └── style.css                  # Tailwind v4 @theme tokens & scrollbar
├── .editorconfig
├── .env.example
├── .gitignore
├── .prettierrc
├── index.html
├── package.json
├── tsconfig.json
├── vite.config.ts
└── vitest.config.ts
```

---

## Katalog Komponen Atomic Design

### 1. Atoms (`import { ... } from '@/components/atoms'`)

| Komponen | Deskripsi & Fitur Utama |
| :--- | :--- |
| `BaseAvatar` | Foto atau inisial otomatis, ukuran `xs`–`xl`, status indicator (`online`, `busy`, `away`, `offline`). |
| `BaseBadge` | Varian `primary`, `success`, `warning`, `danger`, `info`, `neutral`, mode `pill`, dot indicator. |
| `BaseButton` | 6 varian, ukuran `xs`–`lg`, `loading` spinner state, `block`, `icon-left` & `icon-right` slots. |
| `BaseCheckbox` | Custom accessible checkbox dengan `v-model` dan label. |
| `BaseInput` | Label, `clearable`, toggle show/hide `password`, `icon-left`/`icon-right`, `hint`, dan `error`. |
| `BaseOtpInput` | Input OTP / PIN 4–6 digit dengan auto-focus, backspace navigation, dan paste otomatis. |
| `BaseProgress` | Linear progress bar dengan label, persentase otomatis, ukuran `sm`–`lg`, dan 5 varian warna. |
| `BaseRadioGroup` | Radio button standar (`default`) dan varian **selectable card** (`card`), arah `row` / `col`. |
| `BaseRangeSlider` | Slider angka interaktif dengan badge nilai live, min/max/step, dan active track fill. |
| `BaseSkeleton` | Shimmer loading placeholder (`text`, `circle`, `rect`) dengan custom `width` & `height`. |
| `BaseSpinner` | SVG loading spinner (`sm`, `md`, `lg`). |
| `BaseSwitch` | Accessible toggle switch dengan `label` dan `description`. |
| `BaseTagInput` | Input chips/tags (tekan `Enter` / `,` untuk tambah, `Backspace` untuk hapus). |
| `BaseTextarea` | Multi-line textarea dengan `maxLength` character counter, `hint`, dan `error`. |
| `BaseTooltip` | Hover tooltip dengan 4 posisi (`top`, `bottom`, `left`, `right`). |

### 2. Molecules (`import { ... } from '@/components/molecules'`)

| Komponen | Deskripsi & Fitur Utama |
| :--- | :--- |
| `AvatarGroup` | Tumpukan beberapa avatar tim dengan badge overflow `+N`. |
| `BaseAccordion` | Collapsible FAQ/section accordion, mendukung mode single atau `multiple` open. |
| `BaseAlert` | Banner notifikasi (`info`, `success`, `warning`, `danger`), `dismissible`, dan slot `actions`. |
| `BaseCard` | Container card dengan `title`, `subtitle`, slot `header`, `actions`, `footer`, dan opsi `hoverable`. |
| `BaseDatePicker` | Kalender dropdown interaktif, sinkronisasi bulan otomatis dengan `modelValue`, tombol *Today* & *Clear*. |
| `BaseDateRangePicker` | Pemilih rentang tanggal (*Start → End*) dengan highlight range & preset (*Last 7/30 Days*). |
| `BaseDrawer` | Slide-over panel (`right` / `left`), `Teleport`, backdrop blur, body scroll lock, dan `ESC` close. |
| `BaseDropdown` | Action menu dropdown dengan divider, `danger` item, click-outside & `ESC` close. |
| `BaseEmptyState` | Placeholder kondisi kosong dengan slot `icon` dan `action`. |
| `BaseFileUpload` | Drag-and-drop file uploader dengan daftar file, format ukuran otomatis, dan tombol hapus. |
| `BaseModal` | Pop-up modal (`sm`, `md`, `lg`, `xl`), `Teleport`, backdrop blur, body scroll lock, `ESC` close. |
| `BasePagination` | Pagination standalone dengan smart ellipsis, prev/next, dan `v-model:page`. |
| `BasePopover` | Popover interaktif klik-untuk-buka (`top` / `bottom`), click-outside & `ESC` close. |
| `BaseSelect` | Searchable dropdown, mendukung **single** dan **multiple** select (tag chips), `ESC` close. |
| `BaseTabs` | Navigasi tab (`underline` & `pill`) dengan badge counter dan `v-model`. |
| `BaseTimePicker` | Pemilih jam & menit dengan mode **24H** dan **12H (AM/PM)** serta quick presets. |
| `BaseTimeline` | Timeline vertikal untuk audit trail & log aktivitas dengan status dot warna. |
| `ConfirmDialog` | Dialog konfirmasi global berbasis Promise via `useConfirm()` (terpasang otomatis di `AdminLayout`). |
| `ImageLightbox` | Galeri thumbnail + fullscreen Lightbox dengan navigasi keyboard (`←`, `→`, `ESC`). |
| `StatCard` | KPI metric card dengan ikon, trend badge naik/turun, dan subtitle. |
| `ToastContainer` | Stack notifikasi melayang yang dikontrol melalui `useToast()`. |

### 3. Organisms (`import { ... } from '@/components/organisms'`)

| Komponen | Deskripsi & Fitur Utama |
| :--- | :--- |
| `AppSidebar` | Sidebar TailAdmin v2 (`290px` / `90px` collapsed), sticky desktop + mobile drawer, multi-bahasa. |
| `AppHeader` | Topbar `72px` dengan collapse toggle, search `⌘K`, switcher `EN`/`ID`, Theme Customizer, Dark Mode, Notifications, dan Profile dropdown. |
| `AppFooter` | Footer responsif dengan copyright, quick links, dan version badge. |
| `CommandPalette` | Modal pencarian cepat (`⌘K` / `Ctrl+K`) dengan navigasi keyboard (`↑`, `↓`, `Enter`, `ESC`). |
| `ThemeCustomizer` | Drawer live customizer untuk Light/Dark Mode, 5 Brand Accent Color, dan Bahasa. |
| `AnalyticsChart` | Grafik SVG Area interaktif (*Revenue vs Expenses*) dengan switch *Monthly/Quarterly* dan hover tooltip. |
| `FormWizard` | Multi-step wizard dengan progress bar, indikator step, dan slot per langkah (`#step-0`, `#step-1`, dst.). |
| `DataTable` | Tabel enterprise dengan live search, column sorting, pagination, auto-clamp halaman, dan `v-model:selected`. |
| `KanbanBoard` | Papan Kanban drag-and-drop, mendukung `v-model`, tambah/hapus task, dan tombol geser kolom untuk mobile. |
| `GanttChart` | Gantt Chart Table dengan filter status, garis *Today*, progress bar, modal tambah milestone, dan `v-model`. |
| `CalendarView` | Kalender bulanan interaktif dengan kategori warna, tombol *Today*, tambah event, serta modal detail & hapus event. |
| `RichTextEditor` | Editor WYSIWYG ringan dengan toolbar formatting (Bold, Italic, Underline, Heading, List) & `v-model` HTML. |
| `TreeView` | Hierarki folder/node rekursif dengan expand/collapse, ikon, badge, dan selection state. |

### 4. Templates (`import { ... } from '@/components/templates'`)

| Template | Penggunaan |
| :--- | :--- |
| `AdminLayout` | Layout default untuk semua halaman admin (Sidebar + Topbar + Breadcrumb + Main + Footer + Toast). |
| `AuthLayout` | Layout split-screen untuk halaman autentikasi (`Login`, `Register`, `Forgot Password`) dan `404`. |

---

## Daftar Route & Halaman

| Route | Halaman | Layout | Keterangan |
| :--- | :--- | :--- | :--- |
| `/` | `DashboardPage.vue` | `AdminLayout` | KPI `StatCard`, `AnalyticsChart`, Shortcuts, Recent Orders `DataTable` |
| `/trial` | `KitchenSinkPage.vue` | `AdminLayout` | **All-in-One Trial** — seluruh Atoms, Molecules & Organisms dalam 1 halaman |
| `/tables` | `TablesPage.vue` | `AdminLayout` | Advanced `DataTable` + tombol **Export CSV** asli |
| `/kanban` | `KanbanPage.vue` | `AdminLayout` | Workspace `KanbanBoard` drag-and-drop |
| `/gantt` | `GanttPage.vue` | `AdminLayout` | Workspace `GanttChart` timeline |
| `/calendar` | `CalendarPage.vue` | `AdminLayout` | Workspace `CalendarView` |
| `/forms` | `FormElementsPage.vue` | `AdminLayout` | Showcase Input, Select, DatePicker, TimePicker, Switch, Checkbox |
| `/wizard` | `FormWizardPage.vue` | `AdminLayout` | Interactive 4-step `FormWizard` |
| `/components` | `UiComponentsPage.vue` | `AdminLayout` | Showcase Alerts, Modals, Toasts, Buttons, Badges, Avatars |
| `/settings` | `ProfileSettingsPage.vue` | `AdminLayout` | Account Profile, Notification Switches & Avatar Upload |
| `/invoice` | `InvoicePage.vue` | `AdminLayout` | Invoice Preview siap cetak (`window.print()`) + Export CSV |
| `/login` | `LoginPage.vue` | `AuthLayout` | Halaman Login dengan demo credentials & redirect support |
| `/register` | `RegisterPage.vue` | `AuthLayout` | Halaman Registrasi dengan validasi `useForm` |
| `/forgot-password` | `ForgotPasswordPage.vue` | `AuthLayout` | Halaman Reset Password |
| `/:pathMatch(.*)*` | `NotFoundPage.vue` | `AuthLayout` | Halaman 404 Not Found |

---

## Contoh Penggunaan Composables & Utilities

### 1. Validasi Form (`useForm`)

```ts
import { useForm, rules } from '@/composables'

const { values, errors, validate } = useForm(
  { email: '', password: '' },
  {
    email: [rules.required('Email wajib diisi'), rules.email()],
    password: [rules.required(), rules.minLength(8)]
  }
)

const onSubmit = () => {
  if (!validate()) return
  // lanjut submit data
}
```

### 2. Notifikasi Toast (`useToast`)

```ts
import { useToast } from '@/composables'

const { addToast } = useToast()
addToast('Berhasil!', 'Data telah disimpan.', 'success')
```

### 3. Export CSV Client-Side (`downloadCsv`)

```ts
import { downloadCsv } from '@/utils/exportCsv'

downloadCsv(
  'laporan.csv',
  [
    { key: 'name', label: 'Nama' },
    { key: 'role', label: 'Peran' }
  ],
  rows
)
```

### 4. Ganti Tema & Bahasa (`useTheme` & `useI18n`)

```ts
import { useTheme, useI18n } from '@/composables'

const { toggleTheme, setAccent } = useTheme()
const { setLocale, t } = useI18n()

setAccent('emerald') // 'brand' | 'emerald' | 'violet' | 'rose' | 'amber'
setLocale('id')      // 'en' | 'id'
```

---

## Panduan Kustomisasi Cepat

- **Menambah Halaman Baru**: Buat file di `src/pages/NamaPage.vue`, lalu daftarkan di `src/router/index.ts`. Secara otomatis halaman akan memakai `AdminLayout` dan breadcrumb. Tambahkan `meta: { layout: 'auth' }` jika ingin memakai `AuthLayout`.
- **Mengubah Warna Default**: Edit CSS custom properties `--color-brand-*` di `src/style.css` atau preset di `src/composables/useTheme.ts`.
- **Menghubungkan ke Backend API**: Ganti implementasi `login()` & `logout()` di `src/composables/useAuth.ts` dengan endpoint autentikasi backend Anda, lalu manfaatkan `import.meta.env.VITE_API_BASE_URL` dari file `.env`.
