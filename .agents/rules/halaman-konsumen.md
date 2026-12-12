---
trigger: model_decision
description: "Gunakan aturan ini saat membangun atau mengedit halaman sisi Konsumen: Beranda, Surplus Makanan, Katalog Resep, Untuk Toko, serta halaman Masuk dan Daftar (Konsumen & Mitra)."
---

# Spesifikasi Halaman Sisi Konsumen & Autentikasi

## Navigasi Global (Navbar & Footer)
- **Navbar:** Logo FoodSaver (kiri) | Menu: `Beranda`, `Surplus Makanan`, `Katalog Resep`, `Untuk Toko` (tengah) | Tombol `Masuk` (sekunder) dan `Daftar` (primer) di kanan.
- **Footer:** Latar `#2E7D32` teks putih; memuat identitas FoodSaver, tautan `Jelajahi`, dan `About Us`.

## 1. Beranda (`/`)
- **Hero Section (2 kolom asimetris):**
  - Kiri: Slogan *"Makanan baik tak seharusnya terbuang"*, deskripsi singkat, kolom pencarian lokasi berlabel `"Masukkan kecamatan atau kota"`, dan tombol primer `"Cari Makanan"`.
  - Kanan: Foto makanan dengan aksen latar hijau mint diagonal dan kartu rating melayang beraksen amber.
- **Surplus Pilihan Hari Ini:** Grid kartu seragam (3 kolom di desktop), contoh item: *Paket Roti Gula*, `Rp 25.000`, `Ambil 10.22`.
- **Tiga Langkah Untuk Mulai Menyelamatkan:** 3 kartu alur layanan (1. Pilih Surplus, 2. Pesan Daring, 3. Ambil Menjelang Toko Tutup).
- **Statistik Dampak & CTA:** Judul *"Bersama Kita Bisa Kurangi Makanan Terbuang"*, tampilan statistik dampak (Bento Grid di desktop), serta tombol `"Cari Makanan"` dan `"Daftar Sebagai Mitra"`.

## 2. Surplus Makanan (`/surplus`)
- **Panel Filter (kiri):** Saring berdasarkan kategori makanan, jarak, rentang harga (slider), dan jam pengambilan.
- **Grid Katalog (kanan):** Daftar kartu produk makanan lengkap (foto, nama paket, toko, harga coret, harga diskon, persen diskon, jarak, batas waktu ambil).
- **Detail Produk & Pemesanan (Modal atau halaman detail):** Menampilkan rincian isi paket, profil toko mitra, jumlah pesan, dan tombol pesan yang menghasilkan **kode pengambilan** (contoh format: `FS-1048`).

## 3. Katalog Resep (`/resep`)
- **Pencarian Berbasis Bahan:** Input teks yang mengubah bahan tersisa (misalnya `nasi semalam`, `telur`, `wortel`) menjadi chip hijau muda yang dapat dihapus, lalu otomatis memfilter resep yang cocok.
- **Daftar & Detail Resep:** Grid kartu resep (foto, judul, waktu masak, tingkat kesulitan, favorit). Halaman/modal detail resep terbagi jelas dengan subjudul **Bahan** dan **Langkah Memasak**.

## 4. Untuk Toko (`/untuk-toko`)
- Halaman informasi nilai tambah bagi calon mitra (restoran, katering, supermarket, toko roti) dengan tombol CTA langsung ke halaman Daftar peran Mitra.

## 5. Masuk (`/login`) & Daftar (`/register`)
Menggunakan **Split-Screen Layout** (panel kiri hijau `#2E7D32`, panel kanan `#FFFFF0` berisi formulir + tautan "Kembali ke beranda"):
- **Masuk:**
  - Panel kiri: *"Bersama Kurangi Limbah Makanan"* — *"Satu Akun Untuk Memberi Dampak Lebih Besar"*.
  - Panel kanan: Judul *"Selamat Datang Kembali"*, toggle peran (`Konsumen` | `Mitra`), input `Email`, `Password`, checkbox `Ingat Saya`, tombol `Masuk`, tautan *"Belum punya akun? Daftar Sekarang"*.
- **Daftar — Peran Konsumen:**
  - Panel kiri: *"Jadi bagian dari perubahan"* — *"Mulai langkah baikmu bersama FoodSaver"*.
  - Panel kanan: Judul *"Buat Akun"*, toggle peran (`Konsumen` aktif | `Mitra`), input `Nama Lengkap`, `Email`, `Nomor Telp`, `Password`, `Konfirmasi Password`, checkbox persetujuan, tombol `Daftar Sebagai Konsumen`, tautan *"Sudah punya akun? Masuk Disini"*.
- **Daftar — Peran Mitra:**
  - Toggle `Mitra` aktif; field berubah menjadi: `Nama Resto/Usaha`, `Nama Penanggung Jawab`, `No Telp`, `Email`, `Password`, `Konfirmasi Password`, checkbox persetujuan, tombol `Daftar Sebagai Mitra`.