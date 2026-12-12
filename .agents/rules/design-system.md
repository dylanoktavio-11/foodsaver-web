---
trigger: model_decision
description: "Gunakan aturan ini saat mengatur warna, tipografi, styling CSS, atau membangun komponen UI (tombol, kartu, input, filter, badge, ikon) pada website FoodSaver."
---

# Design System & Komponen UI FoodSaver

## Palet Warna
- **Primary (`#2E7D32` — Hijau Tua):** Logo, tombol aksi utama, sorotan teks judul hero, ikon centang, tautan interaktif, panel kiri halaman Auth (Masuk/Daftar), sidebar Dashboard Mitra, dan footer. Teks di atas warna ini wajib putih (rasio kontras ~5:1).
- **Secondary (`#FFFFF0` — Putih Gading / Ivory):** Latar utama navbar, permukaan kartu, panel formulir, area hero, badge netral, dan pilihan peran aktif pada formulir Auth.
- **Accent (`#F5A623` — Amber):** Bintang/kartu rating dan sebagian ikon avatar komunitas (social proof).
- **Aksen Pendukung:** Hijau mint lembut untuk elemen latar diagonal hero dan hijau muda untuk chip input bahan makanan.

## Tipografi
- **Header / Judul (`Poppins`):** Digunakan untuk seluruh heading, judul kartu, dan angka metrik besar. Kesan ramah, geometris, dan modern.
- **Body / Isi (`Inter`):** Digunakan untuk paragraf, deskripsi, label formulir, placeholder, dan teks kecil (ukuran 12–16px agar optimal dibaca di layar).

## Standar Komponen UI
- **Tombol (Buttons):**
  - Primer: latar `#2E7D32`, teks putih.
  - Sekunder: latar putih, garis tepi & teks `#2E7D32`.
  - Semua tombol menggunakan `border-radius: 8px` dengan transisi warna halus saat `hover`.
- **Kartu Produk Makanan:** Foto produk, nama paket, nama toko, harga asli (dicoret), harga diskon, label persen diskon, estimasi jarak, dan batas waktu pengambilan.
- **Kartu Resep:** Foto hidangan, judul resep, estimasi durasi memasak, tingkat kesulitan, dan ikon favorit (toggle).
- **Input Bahan Makanan:** Input teks interaktif di Katalog Resep; setiap bahan yang ditambahkan tampil sebagai chip hijau muda yang memiliki tombol hapus (`x`).
- **Formulir Input Makanan Mitra:** Form ringkas untuk input nama paket, stok/kuantitas, harga jual, dan jadwal pengambilan.
- **Kontrol Filter:** Checkbox, range slider harga, dan dropdown yang berubah ke aksen `#2E7D32` saat aktif/terpilih.
- **Badge Status:** Penanda visual dengan warna sesuai urgensi: `Aktif` / `Tersedia` (hijau), `Hampir Habis` / `Baru` (amber/oranye), `Disiapkan` (biru/netral), `Selesai` / `Sudah Diambil` (abu-abu/hijau lembut).
- **Ikon:** Gunakan satu gaya garis tipis (*outline*) yang seragam (misalnya `lucide-react`) di seluruh antarmuka.

## Layout & Viewport Adaptif
- **Overflow Protection:** Terapkan `overflow-x: clip` pada `html` dan `body` di `src/index.css` untuk mencegah horizontal scroll di seluruh ukuran layar.
- **Container Standar (`.container-fit`):** Gunakan utility class `.container-fit` (`width: min(92%, 1360px); margin-inline: auto;`) pada setiap wrapper halaman/section utama (termasuk `Navbar`) agar margin kiri-kanan seimbang dan konsisten.
- **Skala Font-Size Adaptif:** Atur root `font-size` pada `html` secara adaptif (`16px` default; `14.5px` pada `max-width: 1440px` atau `max-height: 760px`; `13.5px` pada `max-width: 1280px` atau `max-height: 660px`) agar proporsi UI tetap pas pada layar laptop 1280×720 hingga 1920×1080 termasuk Windows scaling 125%–150%.
- **Hero Above-the-Fold:** Pertahankan tinggi `Navbar` tetap `h-[72px]`, gunakan `min-h-[calc(100dvh-72px)]` untuk section Hero, gunakan tipografi fluida (`clamp(...)`) untuk judul utama, dan batasi tinggi visual Hero dengan `max-h-[60dvh]` agar elemen melayang tidak terpotong di layar pendek.