import { Fragment, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  Check,
  Clock,
  Leaf,
  MapPin,
  Search,
  ShoppingBag,
  Sprout,
  Star,
  Store,
  Tag,
  Utensils,
} from 'lucide-react';
import Button from '../../components/ui/Button';
import StatusBadge from '../../components/ui/StatusBadge';
import {
  formatRupiah,
  partnerProfile,
  platformImpactStats,
  surplusPackages,
} from '../../data/mockData';

const HERO_IMAGE =
  'https://images.unsplash.com/photo-1606237906294-ae86d103d715?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&q=85&w=1200';

const POPULAR_LOCATIONS = ['Coblong, Bandung', 'Dago', 'Citarum'];

const SAVING_STEPS = [
  {
    number: '01',
    title: 'Pilih Surplus',
    description:
      'Jelajahi paket surplus makanan berkualitas dari toko roti, kafe, dan restoran lokal di sekitarmu.',
    Icon: Search,
  },
  {
    number: '02',
    title: 'Pesan Daring',
    description:
      'Pilih paket favoritmu, pesan secara praktis lewat FoodSaver, dan nikmati harga hemat hingga lebih dari 50%.',
    Icon: ShoppingBag,
  },
  {
    number: '03',
    title: 'Ambil Menjelang Toko Tutup',
    description:
      'Datang sesuai jadwal pengambilan mitra, tunjukkan kode pesananmu, dan bawa pulang makanan lezat.',
    Icon: MapPin,
  },
];

const BENTO_ICONS = [Utensils, Store, Sprout, Tag];

export default function Home() {
  const [locationQuery, setLocationQuery] = useState('');
  const [searchNotice, setSearchNotice] = useState('');
  const [heroImgSrc, setHeroImgSrc] = useState(HERO_IMAGE);
  const navigate = useNavigate();

  const featuredPackages = surplusPackages
    .filter((pkg) => pkg.isFeaturedToday)
    .slice(0, 3);

  const [primaryStat, ...secondaryStats] = platformImpactStats;

  const handleSearchSubmit = (event) => {
    event.preventDefault();
    const trimmed = locationQuery.trim();
    if (!trimmed) {
      setSearchNotice(
        'Masukkan nama kecamatan atau kota untuk mulai mencari surplus di sekitarmu.'
      );
      return;
    }
    setSearchNotice('');
    navigate(`/surplus?lokasi=${encodeURIComponent(trimmed)}`);
  };

  const handleQuickLocation = (loc) => {
    setLocationQuery(loc);
    setSearchNotice('');
    navigate(`/surplus?lokasi=${encodeURIComponent(loc)}`);
  };

  return (
    <div className="bg-ivory text-gray-800">
      {/* 1. HERO SECTION (2 Kolom Asimetris) */}
      <section className="relative overflow-x-clip min-h-[calc(100dvh-72px)] flex items-center py-6 lg:py-8">
        <div className="container-fit">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            {/* Kolom Kiri (7/12) */}
            <div className="lg:col-span-7 space-y-5">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-primary-soft border border-emerald-800/15 text-primary text-xs sm:text-sm font-medium">
                <Leaf className="w-4 h-4 shrink-0" />
                <span>Selamatkan makanan, selamatkan bumi</span>
              </div>

              <h1 className="font-heading text-[clamp(2rem,3.6vw,3.5rem)] font-bold tracking-tight text-gray-900 leading-[1.15]">
                Makanan baik tak seharusnya{' '}
                <span className="text-primary">terbuang.</span>
              </h1>

              <p className="text-sm sm:text-base text-gray-600 leading-relaxed max-w-xl">
                Temukan makanan surplus berkualitas dari toko lokal dengan harga
                lebih hemat. Setiap pesananmu membawa perubahan nyata bagi
                lingkungan dan pelaku usaha sekitar.
              </p>

              {/* Form Pencarian Lokasi */}
              <div className="max-w-xl space-y-2.5">
                <form
                  onSubmit={handleSearchSubmit}
                  className="bg-white border border-emerald-900/15 rounded-xl p-2 shadow-xs flex flex-col sm:flex-row items-stretch sm:items-center gap-2 focus-within:border-primary focus-within:ring-2 focus-within:ring-primary/20 transition-all"
                >
                  <div className="flex items-center gap-2.5 flex-1 px-2.5 py-1.5">
                    <MapPin className="w-5 h-5 text-primary shrink-0" />
                    <input
                      type="text"
                      value={locationQuery}
                      onChange={(e) => {
                        setLocationQuery(e.target.value);
                        if (searchNotice) setSearchNotice('');
                      }}
                      aria-label="Masukkan kecamatan atau kota"
                      placeholder="Masukkan kecamatan atau kota"
                      className="w-full bg-transparent text-sm text-gray-800 placeholder:text-gray-400 focus:outline-none"
                    />
                  </div>
                  <Button
                    type="submit"
                    variant="primary"
                    size="md"
                    className="sm:px-5 py-2.5 shrink-0"
                  >
                    <Search className="w-4 h-4" />
                    Cari Makanan
                  </Button>
                </form>

                {searchNotice ? (
                  <p
                    role="status"
                    className="text-xs font-medium text-amber-800 bg-accent-soft/70 border border-amber-300/60 rounded-lg px-3 py-1.5 inline-block"
                  >
                    {searchNotice}
                  </p>
                ) : (
                  <div className="flex flex-wrap items-center gap-2 text-xs text-gray-500">
                    <span>Area populer:</span>
                    {POPULAR_LOCATIONS.map((loc) => (
                      <button
                        key={loc}
                        type="button"
                        onClick={() => handleQuickLocation(loc)}
                        className="px-2.5 py-1 rounded-md bg-primary-soft/70 text-primary font-medium hover:bg-primary-soft transition-colors cursor-pointer"
                      >
                        {loc}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Social Proof Komunitas */}
              <div className="pt-2 flex items-center gap-3.5">
                <div className="flex -space-x-2.5" aria-hidden="true">
                  <span className="w-9 h-9 rounded-full bg-primary text-white text-xs font-heading font-bold flex items-center justify-center ring-2 ring-ivory">
                    R
                  </span>
                  <span className="w-9 h-9 rounded-full bg-accent text-amber-950 text-xs font-heading font-bold flex items-center justify-center ring-2 ring-ivory">
                    A
                  </span>
                  <span className="w-9 h-9 rounded-full bg-emerald-700 text-white text-xs font-heading font-bold flex items-center justify-center ring-2 ring-ivory">
                    D
                  </span>
                </div>
                <p className="text-xs sm:text-sm text-gray-600 leading-snug">
                  <strong className="font-semibold text-gray-900">
                    12.000+ penyelamat pangan
                  </strong>
                  <br />
                  sudah bergabung bersama kami
                </p>
              </div>
            </div>

            {/* Kolom Kanan (5/12) — Foto Bentuk Daun + 2 Kartu Melayang */}
            <div className="lg:col-span-5 px-4 sm:px-6">
              <div className="relative mx-auto w-full max-w-[min(100%,60dvh)] aspect-square">
                {/* Bingkai Foto Melengkung Asimetris (Bentuk Daun) */}
                <div className="relative w-full h-full max-h-[60dvh] overflow-hidden rounded-tl-[110px] rounded-br-[110px] rounded-tr-2xl rounded-bl-2xl shadow-lg bg-emerald-50">
                  <img
                    src={heroImgSrc}
                    alt="Aneka bahan pangan dan roti segar dari mitra lokal FoodSaver"
                    onError={() => setHeroImgSrc(partnerProfile.coverImage)}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-linear-to-t from-black/20 via-transparent to-transparent pointer-events-none" />
                </div>

                {/* Kartu Melayang Kanan Atas — Rating & Ulasan */}
                <div className="absolute top-6 -right-3 sm:-right-6 z-20 bg-white rounded-2xl shadow-lg px-4 py-3 border border-emerald-900/10 flex items-center gap-3">
                  <span className="font-heading text-accent text-2xl font-bold leading-none">
                    4.9
                  </span>
                  <div>
                    <p className="font-heading text-xs sm:text-sm font-semibold text-gray-900 leading-tight">
                      Dipercaya komunitas
                    </p>
                    <p className="text-xs text-gray-600">
                      2.400+ ulasan positif
                    </p>
                  </div>
                </div>

                {/* Kartu Melayang Kiri Bawah — Makanan Terselamatkan */}
                <div className="absolute bottom-7 -left-3 sm:-left-8 z-20 bg-white rounded-2xl shadow-lg px-4 py-3 border border-emerald-900/10 flex items-center gap-3">
                  <span className="h-9 w-9 rounded-full bg-primary text-white flex items-center justify-center shrink-0">
                    <Check className="w-5 h-5 stroke-[2.5]" />
                  </span>
                  <div>
                    <p className="font-heading text-sm font-bold text-gray-900 leading-tight">
                      1,2 ton
                    </p>
                    <p className="text-xs text-gray-600">
                      Makanan terselamatkan hari ini
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. SURPLUS PILIHAN HARI INI */}
      <section className="py-16 sm:py-20 bg-white/75 border-y border-emerald-900/10">
        <div className="container-fit space-y-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-1.5">
              <span className="text-xs font-semibold uppercase tracking-wider text-primary">
                Di Sekitarmu
              </span>
              <h2 className="font-heading text-2xl sm:text-3xl font-bold text-gray-900">
                Surplus Pilihan Hari Ini
              </h2>
              <p className="text-sm sm:text-base text-gray-600">
                Makanan lezat dengan harga bersahabat, siap kamu selamatkan
                sebelum toko tutup.
              </p>
            </div>

            <Link
              to="/surplus"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:text-primary-dark group self-start sm:self-auto"
            >
              <span>Lihat Semua</span>
              <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredPackages.map((item) => (
              <article
                key={item.id}
                className="group bg-ivory border border-emerald-900/12 rounded-2xl overflow-hidden shadow-xs hover:shadow-md hover:-translate-y-0.5 transition-all duration-200 flex flex-col"
              >
                <Link
                  to={`/surplus?paket=${item.id}`}
                  className="flex flex-col h-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40"
                >
                  {/* Foto Produk + Label Diskon & Status */}
                  <div className="relative aspect-16/10 overflow-hidden bg-emerald-50">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                    <span className="absolute top-3 left-3 px-2.5 py-1 rounded-md bg-primary text-white text-xs font-semibold shadow-xs">
                      Hemat {item.discountPercent}%
                    </span>
                    <div className="absolute top-3 right-3">
                      <StatusBadge
                        status={item.status}
                        className="bg-ivory/95 backdrop-blur-xs shadow-xs"
                      />
                    </div>
                  </div>

                  {/* Detail Kartu Produk */}
                  <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                    <div className="space-y-1.5">
                      <div className="flex items-center justify-between gap-2 text-xs text-gray-500">
                        <span className="inline-flex items-center gap-1 font-medium text-gray-600 truncate">
                          <Store className="w-3.5 h-3.5 text-primary shrink-0" />
                          {item.storeName}
                        </span>
                        <span className="inline-flex items-center gap-1 shrink-0">
                          <MapPin className="w-3.5 h-3.5 text-primary" />
                          {item.distanceLabel}
                        </span>
                      </div>

                      <h3 className="font-heading text-lg font-bold text-gray-900 group-hover:text-primary transition-colors">
                        {item.name}
                      </h3>

                      <div className="pt-1 flex items-baseline gap-2.5">
                        <span className="font-heading text-xl font-bold text-primary">
                          {formatRupiah(item.discountPrice)}
                        </span>
                        <span className="text-xs text-gray-400 line-through">
                          {formatRupiah(item.originalPrice)}
                        </span>
                      </div>
                    </div>

                    <div className="pt-3.5 border-t border-emerald-900/10 flex items-center justify-between text-xs text-gray-600">
                      <span className="inline-flex items-center gap-1.5 font-medium">
                        <Clock className="w-4 h-4 text-primary shrink-0" />
                        {item.pickupShort}
                      </span>
                      <span className="inline-flex items-center gap-1 font-semibold text-gray-800">
                        <Star className="w-3.5 h-3.5 fill-accent text-accent" />
                        {item.rating}
                      </span>
                    </div>
                  </div>
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 3. TIGA LANGKAH UNTUK MULAI MENYELAMATKAN */}
      <section className="py-16 sm:py-20">
        <div className="container-fit space-y-12">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <span className="text-xs font-semibold uppercase tracking-wider text-primary">
              Mudah dan Berdampak
            </span>
            <h2 className="font-heading text-2xl sm:text-3xl font-bold text-gray-900">
              Tiga Langkah Untuk Mulai Menyelamatkan
            </h2>
            <p className="text-sm sm:text-base text-gray-600">
              Berbuat baik untuk bumi kini semudah memesan makanan favoritmu
              dari mitra terdekat.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-[1fr_auto_1fr_auto_1fr] items-stretch gap-5 md:gap-3 lg:gap-4">
            {SAVING_STEPS.map((step, index) => {
              const StepIcon = step.Icon;
              return (
                <Fragment key={step.number}>
                  <article className="bg-white border border-emerald-900/12 rounded-2xl p-6 sm:p-7 shadow-xs flex flex-col items-center text-center space-y-4">
                    <span className="px-2.5 py-0.5 rounded-full bg-primary-soft text-primary font-heading text-xs font-bold tracking-wider">
                      Langkah {step.number}
                    </span>

                    <div className="w-14 h-14 rounded-2xl bg-primary-soft border border-emerald-800/10 text-primary flex items-center justify-center">
                      <StepIcon className="w-6 h-6 stroke-[1.8]" />
                    </div>

                    <div className="space-y-2">
                      <h3 className="font-heading text-lg font-bold text-gray-900">
                        {step.title}
                      </h3>
                      <p className="text-sm text-gray-600 leading-relaxed">
                        {step.description}
                      </p>
                    </div>
                  </article>

                  {index < SAVING_STEPS.length - 1 && (
                    <div
                      aria-hidden="true"
                      className="hidden md:flex items-center justify-center self-center"
                    >
                      <span className="w-9 h-9 rounded-full bg-ivory border border-emerald-900/15 text-primary flex items-center justify-center shadow-xs">
                        <ArrowRight className="w-4 h-4" />
                      </span>
                    </div>
                  )}
                </Fragment>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. STATISTIK DAMPAK (BENTO GRID) & CTA */}
      <section className="pb-20 pt-4">
        <div className="container-fit">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-5">
            {/* Kartu Utama CTA (7/12 di Desktop) */}
            <div className="md:col-span-2 lg:col-span-7 rounded-2xl bg-primary text-white p-7 sm:p-10 flex flex-col justify-between gap-6 shadow-sm">
              <div className="space-y-3">
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-white/90 bg-white/15 px-3 py-1 rounded-full">
                  <Leaf className="w-3.5 h-3.5" />
                  Mulai Hari Ini
                </span>
                <h2 className="font-heading text-2xl sm:text-3xl lg:text-4xl font-bold text-white leading-tight">
                  Bersama Kita Bisa Kurangi Makanan Terbuang
                </h2>
                <p className="text-sm sm:text-base text-white/90 leading-relaxed max-w-xl">
                  Temukan paket surplus di dekatmu atau daftarkan tokomu menjadi
                  bagian dari gerakan penyelamatan pangan yang berkelanjutan.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3.5">
                <button
                  type="button"
                  onClick={() => navigate('/surplus')}
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-white text-primary font-medium text-sm hover:bg-ivory transition-colors cursor-pointer shadow-xs"
                >
                  <Search className="w-4 h-4" />
                  Cari Makanan
                </button>
                <button
                  type="button"
                  onClick={() => navigate('/register?role=mitra')}
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-transparent text-white border border-white font-medium text-sm hover:bg-white/10 transition-colors cursor-pointer"
                >
                  <Store className="w-4 h-4" />
                  Daftar Sebagai Mitra
                </button>
              </div>
            </div>

            {/* Kartu Bento Sorotan Utama (5/12 di Desktop) */}
            {primaryStat && (
              <div className="md:col-span-2 lg:col-span-5 rounded-2xl bg-primary-soft border border-emerald-900/15 p-7 sm:p-8 flex flex-col justify-between gap-6">
                <div className="flex items-center justify-between gap-3">
                  <span className="w-11 h-11 rounded-xl bg-primary text-white flex items-center justify-center shadow-xs">
                    <Utensils className="w-5 h-5" />
                  </span>
                  <span className="px-3 py-1 rounded-full bg-white/90 border border-emerald-900/10 text-xs font-semibold text-primary">
                    Dampak Komunitas
                  </span>
                </div>

                <div className="space-y-1.5">
                  <p className="font-heading text-4xl sm:text-5xl font-bold text-primary tracking-tight">
                    {primaryStat.value}
                  </p>
                  <h3 className="font-heading text-lg font-bold text-gray-900">
                    {primaryStat.label}
                  </h3>
                  <p className="text-sm text-gray-700 leading-relaxed">
                    {primaryStat.description}
                  </p>
                </div>
              </div>
            )}

            {/* Baris Bawah Bento Grid — 3 Kartu Metrik Pendukung (masing-masing 4/12) */}
            {secondaryStats.map((stat, idx) => {
              const StatIcon = BENTO_ICONS[idx + 1] || Leaf;
              const isAmberAccent = idx === secondaryStats.length - 1;

              return (
                <div
                  key={stat.id}
                  className="lg:col-span-4 rounded-2xl bg-white border border-emerald-900/12 p-6 shadow-xs flex flex-col justify-between gap-4"
                >
                  <div className="flex items-center justify-between">
                    <span
                      className={[
                        'w-10 h-10 rounded-xl flex items-center justify-center',
                        isAmberAccent
                          ? 'bg-accent-soft text-amber-900 border border-amber-300/60'
                          : 'bg-primary-soft text-primary',
                      ].join(' ')}
                    >
                      <StatIcon className="w-5 h-5" />
                    </span>
                    {isAmberAccent && (
                      <span className="px-2.5 py-0.5 rounded-full bg-accent-soft text-amber-900 text-xs font-semibold">
                        Hemat Harian
                      </span>
                    )}
                  </div>

                  <div className="space-y-1">
                    <p className="font-heading text-2xl sm:text-3xl font-bold text-gray-900">
                      {stat.value}
                    </p>
                    <h3 className="font-heading text-sm font-semibold text-primary">
                      {stat.label}
                    </h3>
                    <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                      {stat.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
