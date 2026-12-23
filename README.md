# TailAdmin Vue — Atomic Design Starter Kit

Tema dashboard berbasis Vue 3, TypeScript, Vite, dan Tailwind CSS v4 dengan gaya TailAdmin. Menyediakan komponen reusable, layout admin/autentikasi, serta halaman contoh proyek, tabel, form, kalender, Kanban, dan Gantt.

Tema ini adalah fondasi frontend. Autentikasi dan beberapa alur data masih berupa demo; belum ada integrasi backend, database, atau upload server.

## Panduan untuk pengembang dan AI

| Dokumen | Gunakan untuk |
| --- | --- |
| [AGENTS.md](AGENTS.md) | Aturan kerja AI, batasan perubahan, verifikasi, dan Git. |
| [Arsitektur](docs/ARCHITECTURE.md) | Struktur folder, routing, state, dan titik integrasi backend. |
| [Design system](docs/DESIGN_SYSTEM.md) | Konsistensi warna, tipografi, border, focus, hover, tooltip, dan responsive. |
| [Panduan komponen](docs/COMPONENT_GUIDE.md) | Memilih komponen, memahami model/props/events/slots, dan contoh pemakaian. |

Mulai dari `AGENTS.md`, kemudian baca panduan yang relevan dengan perubahan. Periksa implementasi komponen sebelum menambahkan props atau perilaku baru.

## Menjalankan proyek

Gunakan Node.js 22.x yang memenuhi engine dependency pada `package-lock.json` (minimal 22.13.0 pada jalur 22.x untuk dependency saat ini).

```bash
npm ci
npm run dev
```

Jika memerlukan konfigurasi environment lokal, salin `.env.example` menjadi `.env`, lalu isi pengaturan non-rahasia sesuai kebutuhan. `VITE_APP_NAME` digunakan pada judul dokumen. Nilai `VITE_*` dapat terbaca dari bundle browser; jangan menaruh rahasia server di sana.

Gunakan URL yang ditampilkan Vite. Untuk melihat pola komponen dalam satu halaman, buka `/trial`; contoh input ada pada `/forms`, dan showcase UI pada `/components`.

## Stack

| Bagian | Implementasi |
| --- | --- |
| UI | Vue 3, Composition API, `<script setup lang="ts">`. |
| Bahasa | TypeScript strict. |
| Bundler | Vite 8 dan plugin Vue. |
| Styling | Tailwind CSS v4, token TailAdmin, font Outfit. |
| Routing | Vue Router 5, lazy import, metadata layout, dan auth guard demo. |
| Ikon | `@lucide/vue`. |
| HTML | DOMPurify melalui `sanitizeHtml`. |
| Tooling | ESLint 10, Prettier, GitHub Actions; dependency Vitest tersedia. |

Versi persis mengikuti `package-lock.json`; hindari mengganti dependency sebagai bagian perubahan UI biasa.

## Fitur dan batas demo

- Dashboard menampilkan ringkasan dari sumber data proyek yang sama dengan daftar/detail proyek.
- `useProjects` mendukung operasi proyek di memori; perubahan hilang setelah reload.
- `useAuth` menyediakan pengguna demo default dan menyimpan profil sesi di `localStorage`. Login/register bukan autentikasi server, dan reset password tidak mengirim email.
- Tema terang/gelap, lima preset aksen, locale EN/ID, dan kondisi collapsed sidebar dipersistensikan di browser. Terjemahan belum mencakup seluruh teks halaman.
- Sidebar desktop berukuran 290px/90px; header 64px. Layout mobile, breadcrumb, command palette, dan panel kustomisasi tersedia.
- `DataTable` menyediakan pencarian/sorting/pagination client, selection, visibility kolom, serta slot filter. Filter domain dan cakupan ekspor tetap dikelola halaman.
- Chart keuangan menggunakan data sampel, dengan tampilan bulanan dan agregasi kuartal.
- File upload menyiapkan file dan preview lokal dengan progress simulasi; tidak mengirim file ke endpoint.
- Ekspor CSV membuat unduhan di browser dengan escaping sel dan perlindungan awalan formula spreadsheet.

## Struktur ringkas

```text
public/                  Aset statis dan logo
src/
  components/
    atoms/               Kontrol dasar
    molecules/           Komposisi UI dan overlay
    organisms/           Tabel, board, chart, editor, dan bagian layout
    templates/           AdminLayout dan AuthLayout
  composables/           State dan perilaku bersama
  pages/                 Halaman dan modul proyek
  router/                Route, guard, dan judul dokumen
  utils/                 Sanitasi HTML dan ekspor CSV
  App.vue                Pemilihan layout dan RouterView
  main.ts                Entry aplikasi
  style.css              Token dan gaya dasar TailAdmin
docs/                    Panduan implementasi
AGENTS.md                Instruksi kerja AI
```

## Halaman

| Area | URL |
| --- | --- |
| Dashboard | `/` |
| Proyek | `/projects`, `/projects/create`, `/projects/:id` |
| Workspace | `/tables`, `/kanban`, `/gantt`, `/calendar` |
| Form dan showcase | `/forms`, `/wizard`, `/components`, `/trial` |
| Akun dan invoice | `/settings`, `/invoice` |
| Autentikasi demo | `/login`, `/register`, `/forgot-password` |
| Halaman tidak ditemukan | URL yang tidak cocok dengan route. |

Pemilihan layout dilakukan oleh `App.vue`; gunakan `meta.layout: 'auth'` untuk route autentikasi. Halaman admin yang memerlukan sesi diberi `meta.requiresAuth: true`. Deployment history routing perlu fallback ke `index.html`.

## Perintah dan batas penggunaan

| Perintah | Fungsi |
| --- | --- |
| `npm run dev` | Development server. |
| `node node_modules/eslint/bin/eslint.js src/path/File.vue` | Lint terarah pada file terkait. |
| `npm run lint` | Lint seluruh proyek; bukan pemeriksaan default untuk perubahan kecil. |
| `npm run typecheck` | Pemeriksaan tipe seluruh sumber tanpa emit. |
| `npm run build` | Typecheck lalu build production. |
| `npm run preview` | Melihat hasil build yang sudah tersedia. |
| `npm run format` | Memformat seluruh sumber; hindari untuk perubahan kecil. |

Script `test` dan `test:watch` tersedia dalam package. Sesuai aturan proyek di `AGENTS.md`, AI tidak membuat/mengubah/menjalankan test dan tidak menjalankan build/proses berat sebagai langkah default. Workflow CI yang sudah ada menjalankan lint, typecheck, test, dan build; keberadaan workflow tidak menjadi izin untuk menjalankannya secara lokal.

Dokumentasi ini tidak menyatakan seluruh pemeriksaan tersebut sudah dijalankan atau berhasil. Laporkan pemeriksaan aktual pada setiap perubahan.

## Acuan visual

Gaya dan aset logo mengacu pada [TailAdmin Vue](https://github.com/TailAdmin/vue-tailwind-admin-dashboard). Gunakan komponen/token repository ini sebagai acuan implementasi fitur baru agar hasilnya tetap konsisten.
