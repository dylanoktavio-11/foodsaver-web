import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Award,
  BarChart3,
  Check,
  Clock,
  Coffee,
  Croissant,
  Leaf,
  PackageCheck,
  ShieldCheck,
  ShoppingBasket,
  Sprout,
  Star,
  Store,
  TrendingUp,
  Users,
  Utensils,
} from 'lucide-react';
import {
  impactReportData,
  partnerProfile,
  platformImpactStats,
} from '../../data/mockData';

const BUSINESS_TYPES = [
  {
    id: 'toko-roti',
    title: 'Toko Roti & Pastry',
    examples: 'Roti manis, sourdough, croissant, donat sore hari',
    description:
      'Jaga standar kesegaran etalase setiap pagi dengan menyalurkan panggangan hari ini sebelum toko tutup.',
    Icon: Croissant,
  },
  {
    id: 'restoran-kafe',
    title: 'Restoran & Kafe',
    examples: 'Nasi kotak, lauk harian, salad segar, hidangan siap santap',
    description:
      'Ubah porsi berlebih di jam operasional akhir menjadi paket kejutan hemat yang dinanti pelanggan sekitar.',
    Icon: Coffee,
  },
  {
    id: 'katering',
    title: 'Jasa Katering',
    examples: 'Porsi cadangan acara, paket prasmanan, kue kotak',
    description:
      'Salurkan kelebihan produksi katering yang masih higienis dan layak santap secara terjadwal tanpa terbuang.',
    Icon: Utensils,
  },
  {
    id: 'supermarket',
    title: 'Supermarket & Toko Segar',
    examples: 'Sayur & buah segar, produk susu, makanan kemasan mendekati tanggal terbaik',
    description:
      'Kurangi penyusutan stok produk segar sekaligus bantu keluarga sekitar berbelanja bahan pangan lebih terjangkau.',
    Icon: ShoppingBasket,
  },
];

const VALUE_PILLARS = [
  {
    id: 'val-1',
    title: 'Ubah Surplus Jadi Pendapatan Tambahan',
    description:
      'Pulihkan biaya bahan baku dari makanan berlebih yang sebelumnya berpotensi terbuang menjadi pemasukan harian toko.',
    metric: 'Hingga Rp8,4 jt+',
    metricLabel: 'potensi nilai terselamatkan',
    Icon: TrendingUp,
  },
  {
    id: 'val-2',
    title: 'Jangkau Pelanggan Baru di Sekitarmu',
    description:
      'Perkenalkan kualitas menu usahamu kepada konsumen lokal yang datang langsung mengambil pesanan ke lokasi toko.',
    metric: '76% konsumen',
    metricLabel: 'berpotensi kembali berbelanja reguler',
    Icon: Users,
  },
  {
    id: 'val-3',
    title: 'Kelola Stok Fleksibel & Praktis',
    description:
      'Atur jumlah paket, harga diskon, dan jendela jam pengambilan hanya dalam hitungan menit sesuai sisa produksi harian.',
    metric: '< 2 menit',
    metricLabel: 'untuk memperbarui katalog harian',
    Icon: Clock,
  },
  {
    id: 'val-4',
    title: 'Laporan Dampak Lingkungan Terukur',
    description:
      'Pantau porsi makanan yang terselamatkan dan estimasi emisi CO2e yang berhasil dicegah untuk profil keberlanjutan usahamu.',
    metric: 'Otomatis',
    metricLabel: 'rekap bulanan & lencana mitra',
    Icon: BarChart3,
  },
];

const PARTNER_STEPS = [
  {
    number: '01',
    title: 'Daftarkan Usaha Kulinermu',
    description:
      'Buat akun Mitra FoodSaver secara gratis, lengkapi profil usaha, alamat, serta jam operasional tokomu.',
    Icon: Store,
  },
  {
    number: '02',
    title: 'Unggah Paket Surplus Harian',
    description:
      'Tentukan nama paket, kuota porsi yang tersisa, harga hemat, serta rentang waktu pengambilan menjelang tutup.',
    Icon: Sprout,
  },
  {
    number: '03',
    title: 'Serahkan Pesanan di Toko',
    description:
      'Konsumen memesan secara daring, datang sesuai jadwal, dan menunjukkan kode pengambilan (mis. FS-1048) di kasir.',
    Icon: PackageCheck,
  },
];

const PARTNER_GUARANTEES = [
  'Pendaftaran gratis tanpa biaya langganan bulanan',
  'Bebas mengatur kuota paket atau menonaktifkan toko kapan saja',
  'Pengambilan langsung di toko (tanpa repot mengatur kurir)',
];

export default function ForPartners() {
  const [heroImgFailed, setHeroImgFailed] = useState(false);

  return (
    <div className="bg-ivory text-gray-800">
      {/* 1. HERO SECTION UNTUK MITRA / TOKO (Above-the-Fold) */}
      <section className="relative overflow-x-clip min-h-[calc(100dvh-72px)] flex items-center py-6 lg:py-8 border-b border-emerald-900/10">
        <div className="container-fit">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            {/* Kolom Kiri (7/12): Value Proposition & CTA Daftar Mitra */}
            <div className="lg:col-span-7 space-y-5">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-primary-soft border border-emerald-800/15 text-primary text-xs sm:text-sm font-semibold">
                <Store className="w-4 h-4 shrink-0" />
                <span>Kemitraan Usaha Kuliner FoodSaver</span>
              </div>

              <h1 className="font-heading text-[clamp(2rem,3.5vw,3.35rem)] font-bold tracking-tight text-gray-900 leading-[1.15]">
                Ubah surplus harian menjadi{' '}
                <span className="text-primary">pendapatan & dampak baik.</span>
              </h1>

              <p className="text-sm sm:text-base text-gray-600 leading-relaxed max-w-xl">
                Bergabunglah bersama ratusan toko roti, restoran, katering, dan
                supermarket yang menyelamatkan makanan layak konsumsi setiap
                hari sekaligus menjangkau pelanggan baru di sekitar lokasi usaha.
              </p>

              {/* Poin Keunggulan Singkat */}
              <ul className="space-y-2 pt-0.5">
                {PARTNER_GUARANTEES.map((point) => (
                  <li
                    key={point}
                    className="flex items-center gap-2.5 text-xs sm:text-sm text-gray-700"
                  >
                    <span className="w-5 h-5 rounded-full bg-primary-soft text-primary flex items-center justify-center shrink-0">
                      <Check className="w-3.5 h-3.5 stroke-[2.5]" />
                    </span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>

              {/* Tombol CTA Utama -> /register?role=mitra */}
              <div className="flex flex-wrap items-center gap-3 pt-2">
                <Link
                  to="/register?role=mitra"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-primary text-white font-medium text-sm sm:text-base hover:bg-primary-dark transition-colors shadow-xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40"
                >
                  <span>Daftar Sebagai Mitra</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>

                <Link
                  to="/login?role=mitra"
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-white text-primary border border-primary font-medium text-sm sm:text-base hover:bg-primary-soft transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40"
                >
                  <span>Masuk Portal Mitra</span>
                </Link>
              </div>
            </div>

            {/* Kolom Kanan (5/12): Visual Mitra Contoh (Dapur Roti Nona) */}
            <div className="lg:col-span-5 relative">
              {/* Latar Aksen Hijau Mint Diagonal */}
              <div
                aria-hidden="true"
                className="hidden sm:block absolute -inset-3 rounded-3xl bg-primary-soft -rotate-2 border border-emerald-900/10"
              />

              <div className="relative bg-white rounded-2xl border border-emerald-900/15 shadow-lg overflow-hidden max-h-[60dvh] flex flex-col">
                {/* Foto Sampul Mitra */}
                <div className="relative h-44 sm:h-52 w-full bg-primary-soft overflow-hidden shrink-0">
                  {!heroImgFailed ? (
                    <img
                      src={partnerProfile.coverImage}
                      alt={partnerProfile.restaurantName}
                      onError={() => setHeroImgFailed(true)}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-primary/70">
                      <Croissant className="w-12 h-12" />
                    </div>
                  )}

                  {/* Badge Status Mitra Aktif */}
                  <div className="absolute top-3 left-3 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-ivory/95 text-primary text-xs font-semibold border border-emerald-900/10 shadow-2xs">
                    <span className="w-2 h-2 rounded-full bg-primary" />
                    <span>Studi Kasus Mitra</span>
                  </div>

                  {/* Badge Rating Beraksen Amber (#F5A623) */}
                  <div className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-ivory/95 border border-amber-300/70 shadow-sm">
                    <Star className="w-4 h-4 fill-accent text-accent" />
                    <span className="font-heading text-xs sm:text-sm font-bold text-gray-900">
                      {partnerProfile.rating}
                    </span>
                    <span className="text-xs text-gray-500">
                      ({partnerProfile.reviewCount} ulasan)
                    </span>
                  </div>
                </div>

                {/* Ringkasan Dampak Nyata Mitra Dapur Roti Nona */}
                <div className="p-5 space-y-4 overflow-y-auto">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="text-xs font-semibold text-primary">
                        {partnerProfile.category} · {partnerProfile.city}
                      </p>
                      <h2 className="font-heading text-lg font-bold text-gray-900">
                        {partnerProfile.restaurantName}
                      </h2>
                      <p className="text-xs text-gray-500 mt-0.5">
                        {partnerProfile.activeSinceNote}
                      </p>
                    </div>
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-accent-soft text-amber-900 text-xs font-semibold border border-amber-300/60 shrink-0">
                      <Award className="w-3.5 h-3.5 text-accent" />
                      Rendah Limbah
                    </span>
                  </div>

                  <div className="grid grid-cols-3 gap-2.5 pt-1">
                    <div className="rounded-xl bg-ivory border border-emerald-900/10 p-2.5 text-center">
                      <p className="font-heading text-base sm:text-lg font-bold text-primary">
                        {impactReportData.summary.portionsEquivalent}
                      </p>
                      <p className="text-[11px] text-gray-600 leading-tight mt-0.5">
                        Porsi Terselamatkan
                      </p>
                    </div>
                    <div className="rounded-xl bg-ivory border border-emerald-900/10 p-2.5 text-center">
                      <p className="font-heading text-base sm:text-lg font-bold text-primary">
                        {impactReportData.summary.co2PreventedKg} kg
                      </p>
                      <p className="text-[11px] text-gray-600 leading-tight mt-0.5">
                        CO2e Dicegah
                      </p>
                    </div>
                    <div className="rounded-xl bg-ivory border border-emerald-900/10 p-2.5 text-center">
                      <p className="font-heading text-base sm:text-lg font-bold text-primary">
                        {impactReportData.summary.valueSavedLabel}
                      </p>
                      <p className="text-[11px] text-gray-600 leading-tight mt-0.5">
                        Nilai Ekonomi
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. KATEGORI USAHA YANG COCOK BERGABUNG */}
      <section className="py-14 sm:py-16 bg-white border-b border-emerald-900/10">
        <div className="container-fit space-y-10">
          <div className="max-w-2xl mx-auto text-center space-y-2.5">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary-soft text-primary text-xs font-semibold uppercase tracking-wider">
              <Leaf className="w-3.5 h-3.5" />
              Ekosistem Mitra Kuliner
            </span>
            <h2 className="font-heading text-2xl sm:text-3xl font-bold text-gray-900 tracking-tight">
              Dirancang untuk Berbagai Skala Usaha Makanan
            </h2>
            <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
              Dari dapur roti rumahan hingga jaringan supermarket, setiap pelaku
              usaha pangan dapat mengelola surplus harian dengan mudah.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {BUSINESS_TYPES.map((biz) => {
              const BizIcon = biz.Icon;
              return (
                <article
                  key={biz.id}
                  className="bg-ivory rounded-2xl border border-emerald-900/12 p-5 flex flex-col justify-between gap-4 hover:border-primary/35 hover:shadow-sm transition-all"
                >
                  <div className="space-y-3">
                    <span className="w-11 h-11 rounded-xl bg-primary-soft text-primary flex items-center justify-center">
                      <BizIcon className="w-5 h-5" />
                    </span>
                    <h3 className="font-heading text-lg font-bold text-gray-900">
                      {biz.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                      {biz.description}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-emerald-900/10">
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-primary">
                      Contoh Surplus:
                    </p>
                    <p className="text-xs text-gray-600 mt-0.5 leading-relaxed">
                      {biz.examples}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. NILAI TAMBAH & MANFAAT UTAMA BAGI MITRA */}
      <section className="py-14 sm:py-16">
        <div className="container-fit space-y-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="max-w-2xl space-y-2">
              <span className="text-xs font-semibold uppercase tracking-wider text-primary">
                Mengapa Bermitra dengan FoodSaver
              </span>
              <h2 className="font-heading text-2xl sm:text-3xl font-bold text-gray-900 tracking-tight">
                Nilai Tambah Nyata bagi Operasional & Reputasi Tokomu
              </h2>
            </div>

            <Link
              to="/register?role=mitra"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:text-primary-dark transition-colors self-start md:self-auto"
            >
              <span>Mulai daftarkan usahamu</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {VALUE_PILLARS.map((item) => {
              const PillarIcon = item.Icon;
              return (
                <article
                  key={item.id}
                  className="bg-white rounded-2xl border border-emerald-900/12 p-6 shadow-2xs flex flex-col sm:flex-row items-start gap-4 hover:border-primary/35 transition-colors"
                >
                  <span className="w-12 h-12 rounded-xl bg-primary-soft text-primary flex items-center justify-center shrink-0">
                    <PillarIcon className="w-6 h-6" />
                  </span>

                  <div className="space-y-3 flex-1">
                    <div className="space-y-1.5">
                      <h3 className="font-heading text-lg font-bold text-gray-900">
                        {item.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                        {item.description}
                      </p>
                    </div>

                    <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-ivory border border-emerald-900/10">
                      <span className="font-heading text-xs sm:text-sm font-bold text-primary">
                        {item.metric}
                      </span>
                      <span className="text-xs text-gray-600">
                        · {item.metricLabel}
                      </span>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. CARA KERJA KEMITRAAN (3 LANGKAH MUDAH) */}
      <section className="py-14 sm:py-16 bg-primary-soft/60 border-y border-emerald-900/10">
        <div className="container-fit space-y-10">
          <div className="max-w-2xl mx-auto text-center space-y-2">
            <span className="text-xs font-semibold uppercase tracking-wider text-primary">
              Alur Kemitraan Sederhana
            </span>
            <h2 className="font-heading text-2xl sm:text-3xl font-bold text-gray-900 tracking-tight">
              Tiga Langkah Memulai Penyelamatan Pangan
            </h2>
            <p className="text-sm sm:text-base text-gray-600">
              Tidak perlu integrasi kasir yang rumit. Tim tokomu dapat langsung
              mengelola paket surplus dari peramban.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {PARTNER_STEPS.map((step) => {
              const StepIcon = step.Icon;
              return (
                <article
                  key={step.number}
                  className="relative bg-white rounded-2xl border border-emerald-900/12 p-6 shadow-2xs space-y-4"
                >
                  <div className="flex items-center justify-between">
                    <span className="w-11 h-11 rounded-xl bg-primary text-white flex items-center justify-center shadow-2xs">
                      <StepIcon className="w-5 h-5" />
                    </span>
                    <span className="font-heading text-2xl font-bold text-primary/25">
                      {step.number}
                    </span>
                  </div>
                  <div className="space-y-1.5">
                    <h3 className="font-heading text-lg font-bold text-gray-900">
                      {step.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. TESTIMONI MITRA & DAMPAK BERSAMA + CTA AKHIR */}
      <section className="py-14 sm:py-16">
        <div className="container-fit space-y-10">
          {/* Kutipan Mitra Dapur Roti Nona & Statistik Platform */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            <div className="lg:col-span-6 bg-white rounded-2xl border border-emerald-900/12 p-6 sm:p-8 flex flex-col justify-between gap-6 shadow-2xs">
              <div className="space-y-4">
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-accent-soft text-amber-900 text-xs font-semibold">
                  <ShieldCheck className="w-3.5 h-3.5 text-primary" />
                  Cerita Mitra FoodSaver
                </div>
                <blockquote className="font-heading text-lg sm:text-xl font-semibold text-gray-900 leading-relaxed">
                  “Sebelumnya kami selalu berat hati melihat sisa roti panggangan
                  pagi yang tidak terjual saat jam tutup. Lewat FoodSaver, stok
                  tersebut habis dipesan pelanggan sekitar dan menjadi pemasukan
                  tambahan setiap sore.”
                </blockquote>
              </div>

              <div className="flex items-center justify-between gap-4 pt-4 border-t border-emerald-900/10">
                <div>
                  <p className="font-heading text-sm font-bold text-gray-900">
                    {partnerProfile.ownerName}
                  </p>
                  <p className="text-xs text-gray-600">
                    Pemilik {partnerProfile.restaurantName} ·{' '}
                    {partnerProfile.district}, {partnerProfile.city}
                  </p>
                </div>
                <div className="inline-flex items-center gap-1 text-xs font-semibold text-gray-800 bg-ivory px-3 py-1.5 rounded-lg border border-emerald-900/10">
                  <Star className="w-3.5 h-3.5 fill-accent text-accent" />
                  <span>{partnerProfile.rating}/5.0</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6 grid grid-cols-2 gap-4">
              {platformImpactStats.map((stat) => (
                <div
                  key={stat.id}
                  className="bg-white rounded-2xl border border-emerald-900/12 p-5 flex flex-col justify-between gap-2 shadow-2xs"
                >
                  <p className="font-heading text-2xl sm:text-3xl font-bold text-primary">
                    {stat.value}
                  </p>
                  <div className="space-y-1">
                    <p className="font-heading text-sm font-semibold text-gray-900">
                      {stat.label}
                    </p>
                    <p className="text-xs text-gray-600 leading-relaxed">
                      {stat.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Banner CTA Penutup (#2E7D32 — Teks Putih) */}
          <div className="relative overflow-hidden rounded-3xl bg-primary text-white p-7 sm:p-10 lg:p-12 shadow-md">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-20 -bottom-24 w-80 h-80 rounded-full border border-white/15 bg-white/5"
            />
            <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
              <div className="max-w-2xl space-y-2.5">
                <span className="inline-block text-xs font-semibold uppercase tracking-[0.14em] text-emerald-100">
                  Mulai Hari Ini
                </span>
                <h2 className="font-heading text-2xl sm:text-3xl font-bold text-white leading-tight">
                  Siap menjadikan tokomu bagian dari gerakan penyelamatan pangan?
                </h2>
                <p className="text-sm sm:text-base text-white/90 leading-relaxed">
                  Daftarkan restoran, toko roti, katering, atau supermarketmu
                  sekarang dan mulai salurkan surplus harian dengan mudah.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 shrink-0">
                <Link
                  to="/register?role=mitra"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg bg-white text-primary font-semibold text-sm sm:text-base hover:bg-ivory transition-colors shadow-xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                >
                  <span>Daftar Sebagai Mitra</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  to="/surplus"
                  className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-lg bg-transparent text-white border border-white/60 font-medium text-sm sm:text-base hover:bg-white/10 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                >
                  <span>Lihat Contoh Katalog</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
