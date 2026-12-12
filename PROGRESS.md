# Progress Pengembangan Website FoodSaver

## Tahap 0 — Persiapan & Refactor
- [x] Pecah `src/App.tsx` (71 KB) dan `src/index.css` menjadi struktur modular (`src/pages/`, `src/components/`, `src/data/`).
- [x] Pastikan font `Poppins` & `Inter` serta token warna (`#2E7D32`, `#FFFFF0`, `#F5A623`) sudah terpasang.

## Tahap 1 — Autentikasi & Sisi Konsumen
- [x] Halaman Beranda (`/`) + Navigasi Global (`Navbar` & `Footer`)
- [x] Halaman Masuk & Daftar — Konsumen & Mitra (`/login`, `/register`)
- [x] Halaman Surplus Makanan + Filter & Detail Pemesanan (`/surplus`)
- [x] Halaman Katalog Resep + Input Chip Bahan & Detail Resep (`/resep`)
- [x] Halaman Untuk Toko (`/untuk-toko`)

## Tahap 2 — Dashboard Mitra / Restoran
- [x] Layout Shell Dashboard (Sidebar + Top Bar + Switch Status Toko)
- [x] Ringkasan / Overview + Modal Tambah Makanan (`/mitra`)
- [x] Surplus Makanan + Modal Tambah/Edit/Hapus Surplus (`/mitra/surplus`)
- [x] Pesanan + Filter Tab & Alur Status `Baru → Disiapkan → Selesai` (`/mitra/pesanan`)
- [x] Laporan Dampak + Grafik 6 Bulan & Pencapaian (`/mitra/dampak`)
- [x] Profil Restoran + Form Data, Toggle Status & Progres Profil (`/mitra/profil`)