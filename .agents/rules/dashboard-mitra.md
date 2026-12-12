---
trigger: model_decision
description: "Gunakan aturan ini saat membangun atau mengedit halaman sisi Mitra/Restoran: Sidebar Dashboard, Ringkasan, Surplus Makanan, Pesanan, Laporan Dampak, dan Profil Restoran."
---

# Spesifikasi Dashboard Mitra / Restoran

## Kerangka Utama (Dashboard / Sidebar Layout)
- **Sidebar Kiri (latar `#2E7D32`):** Logo FoodSaver di atas; menu navigasi `Ringkasan`, `Surplus Makanan`, `Pesanan`, `Laporan Dampak`, `Profil Restoran`; tombol `Keluar dari akun` di bagian paling bawah.
- **Top Bar:** Nama toko (`Dapur Roti Nona`), indikator status (`Open` / `Toko sedang aktif`), dan identitas mitra di kanan atas.

## 1. Ringkasan / Overview (`/mitra`)
- **Header:** Label *"SELAMAT DATANG KEMBALI"*, judul *"Halo, Mitra Dapur Roti Nona"*, tombol primer `+ Tambah Makanan`.
- **4 Kartu Metrik:** `Pesanan Hari Ini` (13), `Paket Tersedia` (13), `Porsi Terselamatkan` (13), `Pendapatan Hari Ini` (`Rp 900.000`).
- **Banner Dampak Bulanan:** *"DAMPAK TOKOMU BULAN INI — 126 Porsi Berhasil Diselamatkan"* dilengkapi progress bar target bulanan.
- **Area Bawah (2 kolom):**
  - `List Makanan` (dengan tombol `Tambah Baru`): Daftar singkat paket (contoh: *Paket Roti Gula*, `Rp 25.000`, `8 Paket tersisa`, tombol `Kelola`).
  - `Pesanan Terbaru` (contoh label: `5 Pesanan`): Daftar ringkas pesanan masuk (contoh: *Akhsan Faiz*, `2x Paket Roti Gula`, `10.22`).
- **Modal / Form Mini Tambah Makanan:** Field `Nama Makanan/Paket`, `Jumlah Tersedia`, `Harga`, tombol `Tambah`.

## 2. Surplus Makanan (`/mitra/surplus`)
- **Header:** Label *"Manajemen Katalog"*, judul *"Surplus Makanan"*, subjudul *"Atur paket makanan yang ditampilkan dan pantau ketersediaannya."*, tombol `Tambah Surplus`.
- **3 Kartu Ringkasan:** `Produk Aktif` (3 — Tampil Ke Konsumen), `Stok Menipis` (1 — Perlu Diperbarui), `Total Paket` (17 — Siap Diselamatkan).
- **Daftar Surplus** (subjudul waktu pembaruan, misal *"Diperbarui hari ini, 10.45 WIB"*):
  - *Paket Roti Artisan* | Ambil jam 17.00–20.00 | Stok `8 Paket` | `Rp25.000` | Badge `Aktif` | Tombol `Edit`, `Hapus`.
  - *Pastry Sore Hari* | Ambil jam 17.00–20.00 | Stok `3 Paket` | `Rp18.000` | Badge `Hampir Habis` | Tombol `Edit`, `Hapus`.
  - *Paket Donat Campur* | Ambil jam 17.00–20.00 | Stok `6 Paket` | `Rp22.000` | Badge `Aktif` | Tombol `Edit`, `Hapus`.
- **Modal Tambah Surplus:** Input nama paket (placeholder: *Contoh: Paket Roti Sore*), stok/kuantitas (misal `10`), `Harga Jual` (misal `25000`), jam pengambilan, tombol `Publikasikan`.

## 3. Pesanan (`/mitra/pesanan`)
- **Header:** Label *"Operasional hari ini"*, judul *"Pesanan"*, badge tanggal (*Hari ini, 24 Mei*), subjudul *"Proses pesanan masuk dan pastikan semuanya siap tepat waktu."*
- **4 Kartu Metrik:** `Baru` (2), `Disiapkan` (1), `Selesai` (2), `Nilai Pesanan` (`Rp 195.000`).
- **Tab Filter Status:** `Semua`, `Baru`, `Disiapkan`, `Selesai`.
- **Daftar Pesanan:** Memuat nama pembeli (*Andini Putri*), kode & waktu (`FS-1048`, `10.42 WIB`), detail item (`2x Paket Roti Artisan`), batas ambil (*Ambil sebelum 10.42 WIB*), total harga (`Rp50.000`), badge status, dan tombol aksi dinamis sesuai alur status:
  - Status `Baru` → tombol `Siapkan` (mengubah status menjadi `Disiapkan`).
  - Status `Disiapkan` → tombol `Selesaikan` (mengubah status menjadi `Selesai`).
  - Status `Selesai` → tombol `Detail`.

## 4. Laporan Dampak (`/mitra/dampak`)
- **Header:** Label *"KONTRIBUSI RESTORANMU"*, judul *"Laporan Dampak"*, tombol `Unduh Laporan`.
- **3 Kartu Dampak:**
  - `Makanan Diselamatkan`: `214 kg` (Setara 428 Porsi).
  - `Emisi Dicegah`: `251 kg` (Estimasi CO2e).
  - `Nilai Terselamatkan`: `Rp8,4 jt` (Dari potensi terbuang).
- **Grafik Tren:** Grafik batang `Makanan Diselamatkan` dengan dropdown rentang (`6 bulan`: Des, Jan, Feb, Mar, Apr, Mei).
- **Pencapaian Terbaru:** Daftar lencana capaian, contoh: *Mitra Rendah Limbah* dan *500 Porsi Terselamatkan* (Diraih pada 18 Mei 2025).

## 5. Profil Restoran (`/mitra/profil`)
- **Header:** Label *"Informasi Mitra"*, judul *"Profil Restoran"*, subjudul *"Pastikan informasi usaha yang dilihat konsumen selalu akurat."*
- **Form Data Utama & Kontak Operasional:**
  - `Nama Restoran`: Dapur Roti Nona (keterangan: *Mitra aktif sejak Januari 2025*)
  - `Nama Penanggung Jawab`: Nona Amelia
  - `Email Usaha`: `mitra@dapurnona.id`
  - `Alamat Lengkap`: Jl. Melati Raya No. 18, Bandung, Jawa Barat
  - `Jam Buka`: `08:00` | `Jam Tutup`: `21:00`
  - `Nomor WhatsApp`: `0812 3456 7890`
- **Panel Status & Kelengkapan:**
  - Toggle `Status Toko`: *Toko sedang aktif* ("Konsumen dapat melihat surplusmu.").
  - Kartu progres: *Profil 90% lengkap* ("Tambahkan foto sampul untuk meningkatkan kepercayaan konsumen.") dengan area unggah foto sampul.