# Arsitektur dan alur implementasi

Panduan operasional AI ada di [AGENTS.md](../AGENTS.md). Untuk kontrak detail, baca komponen/composable yang digunakan, bukan mengasumsikan API dari nama komponen.

## Stack dan alur render

Vue 3 Composition API, TypeScript strict, Vite, Tailwind CSS v4, Vue Router, dan `@lucide/vue`. Alias `@/` mengarah ke `src/`, dikonfigurasi di `vite.config.ts` dan `tsconfig.json`.

Alur render: `index.html` → `src/main.ts` → `src/App.vue` → template layout → `RouterView` → halaman → komponen.

`App.vue` memilih `AuthLayout` jika `route.meta.layout === 'auth'`; route lainnya memakai `AdminLayout`. Halaman tidak perlu membungkus dirinya lagi dengan layout.

## Peta tanggung jawab

| Lokasi | Tanggung jawab |
| --- | --- |
| `src/components/atoms/` | Kontrol dasar: tombol, input, badge, avatar, tooltip, dan indikator. |
| `src/components/molecules/` | Komposisi UI: card, select, dropdown, picker, tabs, modal, drawer, dan dialog. |
| `src/components/organisms/` | Bagian kompleks: header/sidebar, tabel, wizard, chart, kalender, board, dan editor. |
| `src/components/templates/` | Kerangka halaman admin dan autentikasi. |
| `src/pages/` | Komposisi fitur/halaman; modul proyek ada di `pages/projects/`. |
| `src/composables/` | State dan perilaku yang digunakan ulang. |
| `src/router/index.ts` | Definisi route, pemilihan metadata layout, auth guard, dan judul dokumen. |
| `src/utils/` | Sanitasi HTML dan ekspor CSV. |
| `src/style.css` | Token TailAdmin, gaya dasar, focus, scrollbar, dan reduced motion. |
| `public/` | Aset statis, termasuk logo TailAdmin dan favicon. |

Folder komponen dan composable memiliki `index.ts` untuk barrel export. Gunakan barrel tersebut untuk API publik yang sudah diekspor. Import langsung diperbolehkan untuk implementasi internal, tipe yang belum diekspor, atau menghindari dependensi melingkar. Jangan membuat ulang tipe yang sudah tersedia.

## Routing dan navigasi

Route saat ini:

| Area | Route |
| --- | --- |
| Dashboard | `/` |
| Proyek | `/projects`, `/projects/create`, `/projects/:id` |
| Workspace | `/kanban`, `/gantt`, `/calendar`, `/tables` |
| Form dan galeri | `/forms`, `/wizard`, `/components`, `/trial` |
| Akun dan invoice | `/settings`, `/invoice` |
| Autentikasi demo | `/login`, `/register`, `/forgot-password` |
| Tidak ditemukan | `/:pathMatch(.*)*` |

Route admin menggunakan `meta.requiresAuth: true`. Guard mengarahkan sesi kosong ke `/login?redirect=...`. Judul tab dibentuk dari `meta.title` dan `VITE_APP_NAME`, dengan fallback nama aplikasi. Breadcrumb admin memakai metadata route; judul dan breadcrumb belum seluruhnya mengikuti locale.

Saat menambah halaman:

1. Tempatkan halaman di `src/pages/` atau folder fitur yang relevan.
2. Daftarkan lazy import beserta `name`, `meta.title`, dan kebutuhan autentikasinya di router.
3. Tambahkan menu di `AppSidebar.vue` jika halaman perlu muncul dalam navigasi utama; gunakan key terjemahan EN/ID.
4. Periksa daftar tujuan pada `CommandPalette.vue` bila halaman perlu tersedia dalam pencarian navigasi.
5. Gunakan layout yang dipilih `App.vue`; jangan memasang sidebar, toast, atau dialog global kedua pada halaman.

## Composable dan batas state

| Composable | Perilaku saat ini |
| --- | --- |
| `useAuth` | Sesi demo bersama melalui module-level ref; profil disimpan ke `localStorage`. Tanpa data tersimpan, tersedia pengguna demo default. Nilai tersimpan `null` berarti sudah sign out. Ini bukan verifikasi identitas oleh server. |
| `useProjects` | Data proyek bersama di memori, termasuk create/update/delete dan timeline. Tidak tersimpan setelah reload dan tidak memanggil API. |
| `useTheme` | Mode terang/gelap dan lima preset aksen; diterapkan ke DOM dan dipersistensikan di `localStorage`. |
| `useI18n` | Locale `en`/`id`, dictionary lokal, dan persistensi locale. `t(key, fallback?)` memakai locale aktif, lalu fallback yang diberikan, lalu key. Tidak otomatis mengambil terjemahan dari EN. |
| `useForm` | Nilai dan error per pemanggilan; `validate`, `validateField`, `reset`, serta `isSubmitting` yang diatur pemanggil. Tidak mengirim request. |
| `useToast` | Daftar toast bersama; `addToast(title, message?, variant?, duration?)`. |
| `useConfirm` | Konfirmasi berbasis Promise, ditampilkan oleh `ConfirmDialog`. Permintaan baru menyelesaikan konfirmasi sebelumnya dengan `false`. |
| `useFloatingPanel` | Posisi popup, Teleport ke overlay terdekat/body, click-outside, dan pengembalian fokus. Import langsung dari file composable. |
| `useOverlay` | Urutan overlay, scroll lock, focus trap, Escape, dan pengembalian fokus. Import langsung dari file composable. |

`AdminLayout` memasang satu `ToastContainer` dan satu `ConfirmDialog`. `AuthLayout` memasang toast, tetapi tidak memasang `ConfirmDialog`; jangan memakai konfirmasi global di layout auth tanpa menyediakan host-nya.

Kanban, Gantt, dan kalender mendukung data melalui `v-model`; tanpa model, masing-masing memakai data demo internal. Chart keuangan memakai sampel internal, bukan respons API. Data profil/notifikasi contoh juga tidak membuktikan integrasi server.

## Integrasi backend

Belum ada HTTP client atau lapisan API bersama. Mulai dari kontrak backend yang nyata sebelum menambah integrasi; jangan mengarang endpoint, field, permission, atau mekanisme token.

- Tempatkan request dan pemetaan respons di lapisan fitur/composable yang sesuai. Komponen UI menerima props dan mengirim event.
- Auth guard client bukan pengganti otorisasi server. Sesuaikan sesi, expiry, logout, dan redirect dengan kontrak backend.
- Variabel `VITE_*` bersifat publik dalam bundle browser; jangan menyimpan rahasia server di sana.
- Keberadaan pengaturan API pada contoh environment tidak otomatis mengaktifkan request jaringan.
- `BaseFileUpload` mengeluarkan `File[]` melalui `change`; progress default adalah simulasi. Mengatur `:simulate-progress="false"` juga tidak melakukan upload server.
- Tetapkan alur loading, kegagalan, validasi server, dan kondisi kosong pada pemilik fitur. Jangan memberi notifikasi sukses sebelum proses nyata berhasil.

## HTML, CSV, dan batas browser

`sanitizeHtml` memakai DOMPurify dengan allowlist dan pembatasan link/style. Gunakan hasil sanitasi saat merender HTML melalui `v-html`; tetap lakukan validasi/sanitasi yang diperlukan pada backend.

Gunakan `toCsvString`/`downloadCsv` dari `src/utils/exportCsv.ts`. Keduanya mempertahankan escaping sel dan penetralan awalan formula spreadsheet. Jangan menggantinya dengan `rows.join(',')`.

Beberapa utilitas dan composable bergantung pada DOM, `File`, `Blob`, atau `localStorage`. Jangan menganggap proyek ini mendukung SSR tanpa penyesuaian yang disengaja. Deployment dengan history routing perlu fallback URL aplikasi ke `index.html`.
