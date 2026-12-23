# Panduan AI untuk TailAdmin Vue

## Mulai dari sini

Proyek ini adalah tema dashboard Vue 3 + TypeScript dengan Tailwind CSS v4 dan gaya TailAdmin. Gunakan `<script setup lang="ts">`, komponen existing, dan pola Atomic Design yang sudah ada. Pertahankan framework dan pola Vue/TypeScript repository ini.

Baca panduan sesuai pekerjaan, tanpa memindai seluruh proyek:

- [Arsitektur](docs/ARCHITECTURE.md): lokasi implementasi, routing, state, dan batas integrasi backend.
- [Design system](docs/DESIGN_SYSTEM.md): token visual, interaksi, aksesibilitas, dan responsive.
- [Panduan komponen](docs/COMPONENT_GUIDE.md): pemilihan komponen serta kontrak penggunaannya.
- [README](README.md): instalasi, perintah, dan gambaran fitur.

Instruksi pengguna pada tugas yang sedang dikerjakan menjadi acuan utama. Dokumentasi menjelaskan pola; kode komponen adalah sumber kebenaran untuk props, slots, events, dan perilaku aktual. Jika berbeda, periksa kode sebelum mengimplementasikan perubahan.

## Eksekusi dan batasan

- Kerjakan langsung permintaan yang jelas. Ajukan pertanyaan hanya untuk ketidakpastian penting atau izin yang belum tersedia.
- Untuk penelusuran struktural, gunakan skill codebase-memory yang terpasang tanpa memulai indexing atau full scan.
- Gunakan pencarian terarah dengan `rg`; baca file terkait dan pemanggilnya secukupnya. Jangan melakukan full-project scanning atau indexing.
- Jangan membuat, mengubah, menghapus, atau menjalankan test case, test suite, maupun test runner, termasuk Vitest, PHPUnit, dan Pest.
- Jangan menjalankan build, pemindaian penuh, atau proses berat sebagai pemeriksaan default. Utamakan pemeriksaan manual dan statis yang terbatas pada file terkait.
- Jangan membuat atau mengubah `context.md` maupun `CONTEXT.md`.
- Buat dokumentasi, laporan, atau file pendukung tambahan hanya jika diminta pengguna.
- Jangan mengubah struktur database atau membuat migration tanpa permintaan eksplisit. Repository ini belum menyediakan backend/database.
- Saat membaca konfigurasi, jangan tampilkan nilai password, token, API key, atau isi rahasia lainnya. Tampilkan hanya pengaturan non-rahasia yang relevan dan hindari membuka konfigurasi rahasia yang tidak diperlukan.

## Standar perubahan kode

- Pertahankan struktur, penamaan, route, kontrak komponen, validasi, filter, pagination, dan perilaku fitur yang sudah ada.
- Gunakan komponen existing sebelum membuat komponen baru. Tambahkan abstraksi hanya jika ada kebutuhan penggunaan ulang yang nyata.
- Pisahkan logika halaman/domain dari komponen UI umum. Jangan memasukkan panggilan API khusus fitur ke atom atau molecule.
- Tulis parameter, kondisi, object, dan atribut panjang secara vertikal dengan indentasi file existing. Gunakan spacing antarblok logika secukupnya.
- Hindari duplikasi, nested condition berlebihan, komentar panjang, serta refactor di luar scope. Pertahankan komentar lama yang relevan.
- Jangan memformat seluruh file/proyek untuk perubahan kecil. Jangan menjalankan `npm run format` sebagai langkah otomatis.
- Pertahankan gaya TailAdmin: token semantik, Outfit, focus yang terlihat, dark mode, dan pola interaksi yang konsisten.
- Untuk teks UI baru yang diterjemahkan, tambahkan key pada kedua locale di `useI18n.ts`. Jangan memperkenalkan sistem terjemahan kedua.
- Jangan mengubah fitur demo menjadi klaim integrasi produksi. Jelaskan simulasi autentikasi, upload, dan penyimpanan sesuai implementasinya.
- Pertahankan sanitasi HTML dan perlindungan formula CSV. Jangan menonaktifkan aturan lint atau perlindungan keamanan untuk menyembunyikan masalah.

## Alur kerja

1. Baca `git status --short` dan kenali perubahan pengguna yang sudah ada.
2. Tentukan file terkait dari panduan dan kode pemanggil; verifikasi API yang akan digunakan.
3. Terapkan perubahan seminimal mungkin namun lengkap, tanpa mengubah pekerjaan lain.
4. Periksa referensi, tipe data, kondisi kosong/error/loading, dark mode, dan akses keyboard yang terdampak.
5. Untuk perubahan UI, tinjau browser lokal pada desktop dan ponsel bila tersedia; perhatikan overflow, hover, focus, dan pengembalian fokus overlay.
6. Gunakan lint per file atau pemeriksaan sintaks terarah jika relevan. Jangan menjalankan test suite/build. Hentikan server atau browser sementara yang Anda mulai setelah selesai.
7. Baca diff dan jalankan `git diff --check` bila tersedia. Laporkan pemeriksaan yang benar-benar dilakukan beserta keterbatasannya.

## Git dan hasil akhir

- Pertahankan perubahan yang sudah ada, termasuk perubahan yang belum di-commit. Jangan membatalkan atau menimpa pekerjaan pengguna.
- Jangan menjalankan commit, amend, push, merge, rebase, reset, clean, atau force push tanpa instruksi pengguna yang sesuai.
- Status CI lokal atau hasil pemeriksaan terbatas tidak membuktikan CI remote sudah berhasil. Jangan mengklaim sinkronisasi remote tanpa memverifikasinya.
- Gunakan bahasa Indonesia yang ringkas: apa yang berubah, file utama, pemeriksaan yang dilakukan, serta hambatan yang masih ada.
- Jangan menampilkan ulang seluruh kode atau membuat laporan tambahan tanpa diminta.
