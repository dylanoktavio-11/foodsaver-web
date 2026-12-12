# FoodSaver — Aturan Global Proyek

## Ringkasan Proyek
FoodSaver adalah platform web penyelamatan pangan (anti *food waste*) yang menghubungkan dua ekosistem utama:
1. **Sisi Konsumen (Masyarakat Umum):** Menjelajahi dan memesan paket surplus makanan diskon dari mitra sekitar, serta mencari rekomendasi resep berbasis bahan sisa di rumah.
2. **Sisi Mitra / Restoran (Industri Makanan):** Mengelola katalog paket surplus harian, memproses pesanan masuk, memantau laporan dampak lingkungan, dan mengatur profil toko.

## Tech Stack & Struktur Proyek
- **Stack:** Vite + React (**JSX**, tanpa TypeScript) + Tailwind CSS v4 + `react-router-dom` + `lucide-react` (`npm` sebagai package manager).
- **Bahasa UI:** Bahasa Indonesia yang formal, jelas, dan ramah.
- **Struktur Folder Aktif:**
  - `src/components/` — Komponen global (`Navbar.jsx`, `Footer.jsx`, `PartnerLayout.jsx`) dan UI dasar (`src/components/ui/`).
  - `src/pages/consumer/` — Halaman konsumen & autentikasi (`Home.jsx`, `SurplusPage.jsx`, `RecipeCatalog.jsx`, `ForPartners.jsx`, `Login.jsx`, `Register.jsx`).
  - `src/pages/partner/` — Halaman dashboard mitra (`Overview.jsx`, `PartnerSurplus.jsx`, `PartnerOrders.jsx`, `ImpactReport.jsx`, `RestaurantProfile.jsx`).
  - `src/data/mockData.js` — Pusat data dummy lokal (mitra contoh: **Dapur Roti Nona**).
- **Identitas Visual Inti:**
  - Primary: Hijau Tua `#2E7D32`
  - Secondary / Latar: Putih Gading (Ivory) `#FFFFF0`
  - Accent: Amber `#F5A623`
  - Tipografi: `Poppins` (heading/judul), `Inter` (body/isi 12–16px).

## Aturan Referensi Visual & Kode Figma (Hemat Token)
- Folder `web-wireframe/` berisi gambar satuan wireframe dan `ref-figma/` berisi kode ekspor Figma AI (`App.tsx`, `index.css`).
- **JANGAN** memindai seluruh isi folder `ref-wireframe/` atau membaca keseluruhan `ref-figma/App.tsx` sekaligus.
- Baca file di `web-wireframe/` atau `ref-figma/` **hanya** jika dipanggil secara eksplisit dengan `@` pada sesi tersebut, dan ambil bagian spesifik yang relevan dengan halaman yang sedang dikerjakan saja.
- Konversikan setiap referensi tata letak, label, atau komponen dari `ref-figma/` ke **React JSX + Tailwind CSS** sesuai aturan di `.agents/rules/design-system.md`.
- Jika pengguna meminta membaca frame yang sedang dipilih di Figma Desktop melalui MCP, gunakan hanya untuk halaman aktif.

## Aturan Efisiensi Token & Alur Kerja
- **JANGAN** membaca atau memodifikasi `package-lock.json` dan `node_modules/`.
- Kerjakan hanya **1 halaman atau 1 tahap per sesi chat** mengacu pada `PROGRESS.md`, tanpa mengubah file di luar lingkup tugas.
- Gunakan data dummy terpusat di `src/data/mockData.js` hingga diminta integrasi backend.
- Setelah satu halaman selesai dan bebas error, perbarui tanda centang pada `PROGRESS.md`.