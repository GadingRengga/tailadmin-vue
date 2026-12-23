# Design system TailAdmin

Identitas visual proyek mengikuti TailAdmin dengan font Outfit dan komponen yang sudah tersedia. [AGENTS.md](../AGENTS.md) menjelaskan batasan pengerjaan; [panduan komponen](COMPONENT_GUIDE.md) menjelaskan cara memakainya.

## Sumber kebenaran

- `src/style.css`: token warna, tipografi, shadow, focus, dan reduced motion.
- `src/composables/useTheme.ts`: preset aksen dan pergantian tema.
- `index.html`: inisialisasi tema sebelum aplikasi dimuat serta pemuatan font.
- Komponen existing: ukuran, varian, spacing, dan perilaku interaksi aktual.

Perubahan palet brand/preset perlu diselaraskan pada CSS, preset composable, dan inisialisasi di `index.html` agar warna awal dan setelah mount tidak berbeda. Jangan menambahkan stylesheet tema atau sistem token kedua.

## Warna dan permukaan

| Kebutuhan | Token/pola |
| --- | --- |
| Aksi utama dan navigasi aktif | `brand-*`; dasar `brand-500`, hover tombol `brand-600`. |
| Teks, border, latar netral | `gray-*`. |
| Keberhasilan | `success-*`. |
| Kesalahan atau aksi destruktif | `error-*`. API komponen tetap memakai varian `danger`. |
| Peringatan | `warning-*`. |
| Informasi | `blue-light-*`. API komponen tetap memakai varian `info`. |
| Latar halaman | `bg-gray-50 dark:bg-gray-900`. |
| Panel | `bg-white dark:bg-gray-900`; panel mengambang tertentu memakai `gray-dark`. |
| Border panel | `border-gray-200 dark:border-gray-800`. |
| Border input | `border-gray-300 dark:border-gray-700`. |
| Judul/isi utama | `text-gray-800` atau `text-gray-900`, dengan pasangan dark mode yang sesuai. |
| Teks pendukung | `text-gray-500 dark:text-gray-400`. |

Jangan memakai emerald/rose/amber bawaan Tailwind untuk status baru. Warna avatar anggota atau kategori boleh berbeda jika memang mewakili identitas/kategori, bukan status. Preset aksen alternatif tetap didukung; hindari nilai hex hardcoded pada komponen fitur.

## Tipografi

| Kelas | Ukuran / line-height | Penggunaan |
| --- | --- | --- |
| `text-theme-xs` | 12 / 18px | Metadata, hint, badge, tooltip. |
| `text-theme-sm` | 14 / 20px | Isi UI, label, kontrol, dan menu. |
| `text-theme-xl` | 20 / 30px | Nilai atau judul bagian yang memerlukan penekanan. |
| `text-title-sm` | 30 / 38px | Judul autentikasi dan nilai statistik besar. |
| `text-title-md` | 36 / 44px | Judul autentikasi pada layar lebih lebar. |
| `text-title-lg`, `xl`, `2xl` | 48/60, 60/72, 72/90px | Tersedia dalam token; gunakan hanya jika kebutuhan halaman mendukung. |

Judul halaman admin existing umumnya memakai `text-2xl font-semibold`; jangan membesarkan semua judul ke ukuran autentikasi. Gunakan `font-medium` untuk label/aksi dan `font-semibold` untuk judul/nilai penting. Angka tabel/keuangan memakai `tabular-nums`. Hindari ukuran arbitrer baru jika token yang sesuai tersedia.

## Spacing, border, dan shadow

- Jarak antarbagian halaman umumnya `space-y-6` atau `space-y-8`; ikuti halaman terkait.
- Panel umum memakai `rounded-2xl`, border 1px, dan padding `p-5 sm:p-6` melalui `BaseCard`.
- Input dan tombol umumnya `rounded-lg`; popup menu umumnya `rounded-xl`. Tombol ikon utilitas header memakai bentuk bulat.
- Header saat ini setinggi 64px (`h-16`); sidebar desktop 290px atau 90px saat collapsed. Jangan menambahkan offset halaman manual yang bertentangan dengan layout.
- Gunakan `shadow-theme-xs/sm/md/lg/xl` sesuai tingkat elevasi. Tooltip memakai `shadow-tooltip`.
- Panel informasi biasa tidak perlu shadow tebal, animasi naik saat hover, glow, atau gradient dekoratif.
- Border dan padding dibuat oleh komponen container. Hindari membungkus komponen yang sudah memiliki panel dengan card tambahan tanpa kebutuhan pengelompokan.

## Hierarki interaksi

- Aksi utama memakai `BaseButton variant="primary"`; aksi sekunder memakai `outline` atau `secondary`; aksi ringan memakai `ghost`.
- Aksi destruktif memakai `danger` dan konfirmasi saat penghapusan memerlukan persetujuan pengguna produk.
- Navigasi memakai `RouterLink`; aksi memakai `button`. Jangan menaruh button di dalam link atau link di dalam button.
- Tombol ikon harus memiliki nama aksesibel dan tooltip jika maknanya tidak jelas. Gunakan pola header, bukan tombol persegi/berukuran berbeda untuk satu kontrol utilitas baru.
- Kartu informatif tidak diberi cursor/hover seolah bisa diklik. Untuk area interaktif, gunakan elemen semantik dengan penanda aksi yang jelas.
- Disabled menonaktifkan tindakan, mengubah cursor, dan mengurangi penekanan. `loading` pada `BaseButton` menonaktifkan tombol; pemanggil tetap mengelola siklus async.

## Focus, tooltip, dan overlay

Focus memakai warna brand dengan ketebalan 4px dan intensitas 12%, melalui token `shadow-focus-ring` atau kelas ring komponen. Jangan menghapus indikator focus tanpa pengganti. Error input memakai focus warna error.

Input gabungan seperti tag input menempatkan focus ring pada container; hindari ring kedua pada input internal. Pertahankan dukungan forced-colors dan reduced motion pada CSS dasar.

`BaseTooltip` muncul saat hover atau fokus keyboard, bukan semata karena fokus otomatis setelah modal dibuka dengan mouse. Jangan menggantinya dengan atribut `title` untuk kontrol yang sudah memakai tooltip. Sambungkan ID tooltip melalui `aria-describedby` pada tombol.

Modal/drawer memakai helper overlay bersama. Popup memakai helper floating panel; jangan menambahkan z-index besar, scroll lock, click-outside, atau focus trap kedua untuk mengatasi masalah posisi. Pertahankan Escape, urutan Tab, dan fokus kembali ke pemicu. Tooltip di dalam modal harus tetap berada pada lapisan overlay yang sesuai.

## Responsive, bahasa, dan isi

- Ikuti breakpoint dan pola layout existing. Pastikan tidak ada overflow horizontal pada seluruh halaman.
- Tabel yang lebar boleh memiliki area scroll horizontal di dalam komponen. Nama, angka, dan kontrol tetap harus terbaca.
- Periksa desktop dan ponsel serta terang/gelap untuk perubahan visual yang relevan. Jangan hanya menambahkan `dark:` pada latar tanpa memeriksa teks, border, hover, dan focus.
- Gunakan ikon `@lucide/vue`, umumnya `h-4 w-4` di kontrol kecil dan `h-5 w-5` di tombol ikon header. Ikon dekoratif diberi `aria-hidden="true"`.
- Tambahkan key EN dan ID dalam `useI18n.ts` untuk UI baru yang diterjemahkan. Terjemahan saat ini belum mencakup semua halaman; jangan mengklaim seluruh UI otomatis bilingual.
- Beri label jelas pada sampel dan simulasi. Jangan menambahkan angka pertumbuhan, klaim produksi, integrasi provider, atau notifikasi sukses yang tidak didukung proses nyata.
