import { useCallback, useEffect, useMemo, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import {
  Check,
  CheckCircle2,
  Clock,
  Copy,
  Leaf,
  Lock,
  LogIn,
  MapPin,
  Minus,
  Package,
  Plus,
  RotateCcw,
  Search,
  ShieldCheck,
  ShoppingBag,
  SlidersHorizontal,
  Star,
  Store,
  Ticket,
  UserPlus,
  X,
} from 'lucide-react';
import ProductCard from '../../components/ProductCard';
import Button from '../../components/ui/Button';
import StatusBadge from '../../components/ui/StatusBadge';
import {
  formatRupiah,
  partnerProfile,
  surplusPackages,
} from '../../data/mockData';
import { useAuthUser } from '../../utils/auth';

const MIN_PRICE = 15000;
const MAX_PRICE = 35000;

const DISTANCE_OPTIONS = [
  { value: 'all', label: 'Semua Jarak', maxKm: Infinity },
  { value: '1', label: '≤ 1 km dari lokasi', maxKm: 1 },
  { value: '2', label: '≤ 2 km dari lokasi', maxKm: 2 },
  { value: '3', label: '≤ 3 km dari lokasi', maxKm: 3 },
];

const PICKUP_OPTIONS = [
  { value: 'all', label: 'Semua Jam Pengambilan' },
  { value: 'sore', label: 'Sore (17.00–20.00 WIB)' },
  { value: 'malam', label: 'Malam (18.30–21.00 WIB)' },
  { value: '18.30–20.30', label: 'Pukul 18.30–20.30 WIB' },
  { value: '19.00–21.00', label: 'Pukul 19.00–21.00 WIB' },
];

const SORT_OPTIONS = [
  { value: 'recommended', label: 'Rekomendasi' },
  { value: 'nearest', label: 'Jarak Terdekat' },
  { value: 'lowest-price', label: 'Harga Terendah' },
  { value: 'highest-discount', label: 'Diskon Terbesar' },
];

function generatePickupCode() {
  const randomFourDigits = Math.floor(1000 + Math.random() * 9000);
  return `FS-${randomFourDigits}`;
}

function normalizeText(value) {
  return value
    .toLowerCase()
    .replace(/[^\p{L}\p{N}]+/gu, ' ')
    .trim();
}

export default function SurplusPage() {
  const navigate = useNavigate();
  const authUser = useAuthUser();
  const [searchParams, setSearchParams] = useSearchParams();
  const initialLocationParam = searchParams.get('lokasi') || '';
  const initialPackageParam = searchParams.get('paket') || '';
  const initialQtyParam = Math.max(
    1,
    Math.min(4, Number(searchParams.get('qty')) || 1)
  );

  // Data katalog lokal agar perubahan stok saat pemesanan langsung tercermin
  const [packages, setPackages] = useState(() =>
    surplusPackages.map((pkg) => ({ ...pkg }))
  );

  // State pencarian & filter
  const [searchInput, setSearchInput] = useState(initialLocationParam);
  const [searchQuery, setSearchQuery] = useState(initialLocationParam);
  const [selectedCategories, setSelectedCategories] = useState([]);
  const [selectedDistance, setSelectedDistance] = useState('all');
  const [maxPrice, setMaxPrice] = useState(MAX_PRICE);
  const [selectedPickup, setSelectedPickup] = useState('all');
  const [sortBy, setSortBy] = useState('recommended');
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);

  // State modal detail produk & pemesanan
  const [selectedPackageId, setSelectedPackageId] = useState(
    initialPackageParam || null
  );
  const [quantity, setQuantity] = useState(initialQtyParam);
  const [customerNote, setCustomerNote] = useState('');
  const [orderReceipt, setOrderReceipt] = useState(null);
  const [lastOrderBanner, setLastOrderBanner] = useState(null);
  const [copiedCode, setCopiedCode] = useState(false);
  const [modalImgFailed, setModalImgFailed] = useState(false);

  // Daftar kategori unik beserta jumlah paket
  const categoryOptions = useMemo(() => {
    const counts = new Map();
    packages.forEach((pkg) => {
      counts.set(pkg.category, (counts.get(pkg.category) || 0) + 1);
    });
    return Array.from(counts.entries()).map(([name, count]) => ({
      name,
      count,
    }));
  }, [packages]);

  const activePackage = useMemo(
    () => packages.find((pkg) => pkg.id === selectedPackageId) || null,
    [packages, selectedPackageId]
  );

  const handleCloseModal = useCallback(() => {
    setSelectedPackageId(null);
    setOrderReceipt(null);
    setCopiedCode(false);

    if (searchParams.has('paket') || searchParams.has('qty')) {
      const nextParams = new URLSearchParams(searchParams);
      nextParams.delete('paket');
      nextParams.delete('qty');
      setSearchParams(nextParams, { replace: true });
    }
  }, [searchParams, setSearchParams]);

  // Kunci scroll body dan tangani tombol Escape saat modal terbuka
  useEffect(() => {
    if (!activePackage) return undefined;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        handleCloseModal();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [activePackage, handleCloseModal]);

  // Hitung filter aktif
  const activeFilterCount =
    (searchQuery.trim() ? 1 : 0) +
    selectedCategories.length +
    (selectedDistance !== 'all' ? 1 : 0) +
    (maxPrice < MAX_PRICE ? 1 : 0) +
    (selectedPickup !== 'all' ? 1 : 0);

  // Penyaringan & pengurutan paket surplus
  const filteredPackages = useMemo(() => {
    const queryWords = normalizeText(searchQuery).split(' ').filter(Boolean);
    const distanceConfig =
      DISTANCE_OPTIONS.find((opt) => opt.value === selectedDistance) ||
      DISTANCE_OPTIONS[0];

    const result = packages.filter((item) => {
      // 1. Filter kata kunci / lokasi
      if (queryWords.length > 0) {
        const searchable = normalizeText(
          `${item.name} ${item.storeName} ${item.location} ${item.category}`
        );
        const matchesQuery = queryWords.every((word) =>
          searchable.includes(word)
        );
        if (!matchesQuery) return false;
      }

      // 2. Filter kategori makanan
      if (
        selectedCategories.length > 0 &&
        !selectedCategories.includes(item.category)
      ) {
        return false;
      }

      // 3. Filter jarak lokasi
      if (item.distanceKm > distanceConfig.maxKm) {
        return false;
      }

      // 4. Filter batas harga diskon
      if (item.discountPrice > maxPrice) {
        return false;
      }

      // 5. Filter jam pengambilan
      if (selectedPickup !== 'all') {
        if (selectedPickup === 'sore') {
          if (!item.pickupWindow.toLowerCase().startsWith('sore')) return false;
        } else if (selectedPickup === 'malam') {
          if (!item.pickupWindow.toLowerCase().startsWith('malam'))
            return false;
        } else if (item.pickupTime !== selectedPickup) {
          return false;
        }
      }

      return true;
    });

    // Pengurutan
    return [...result].sort((a, b) => {
      if (sortBy === 'nearest') return a.distanceKm - b.distanceKm;
      if (sortBy === 'lowest-price') return a.discountPrice - b.discountPrice;
      if (sortBy === 'highest-discount')
        return b.discountPercent - a.discountPercent;
      return 0;
    });
  }, [
    packages,
    searchQuery,
    selectedCategories,
    selectedDistance,
    maxPrice,
    selectedPickup,
    sortBy,
  ]);

  const handleSearchSubmit = (event) => {
    event.preventDefault();
    const trimmed = searchInput.trim();
    setSearchQuery(trimmed);

    const nextParams = new URLSearchParams(searchParams);
    if (trimmed) {
      nextParams.set('lokasi', trimmed);
    } else {
      nextParams.delete('lokasi');
    }
    setSearchParams(nextParams, { replace: true });
  };

  const handleClearSearch = () => {
    setSearchInput('');
    setSearchQuery('');
    const nextParams = new URLSearchParams(searchParams);
    nextParams.delete('lokasi');
    setSearchParams(nextParams, { replace: true });
  };

  const toggleCategory = (categoryName) => {
    setSelectedCategories((prev) =>
      prev.includes(categoryName)
        ? prev.filter((cat) => cat !== categoryName)
        : [...prev, categoryName]
    );
  };

  const handleResetFilters = () => {
    setSearchInput('');
    setSearchQuery('');
    setSelectedCategories([]);
    setSelectedDistance('all');
    setMaxPrice(MAX_PRICE);
    setSelectedPickup('all');
    setSortBy('recommended');

    const nextParams = new URLSearchParams(searchParams);
    nextParams.delete('lokasi');
    setSearchParams(nextParams, { replace: true });
  };

  const handleOpenModal = (pkg) => {
    setSelectedPackageId(pkg.id);
    setQuantity(1);
    setCustomerNote('');
    setOrderReceipt(null);
    setCopiedCode(false);
    setModalImgFailed(false);
  };

  const buildAuthRedirectUrl = (authRoute) => {
    if (!activePackage) return authRoute;
    const returnParams = new URLSearchParams();
    if (searchQuery) returnParams.set('lokasi', searchQuery);
    returnParams.set('paket', activePackage.id);
    returnParams.set('qty', String(quantity));
    const returnTarget = `/surplus?${returnParams.toString()}`;
    return `${authRoute}?redirect=${encodeURIComponent(returnTarget)}`;
  };

  const handlePlaceOrder = () => {
    if (!activePackage || activePackage.stock <= 0) return;

    // Wajibkan pengguna masuk atau daftar sebelum membeli paket surplus
    if (!authUser) {
      navigate(buildAuthRedirectUrl('/login'));
      return;
    }

    const safeQty = Math.min(quantity, Math.min(activePackage.stock, 4));
    const code = generatePickupCode();
    const totalPrice = activePackage.discountPrice * safeQty;
    const totalSaved =
      (activePackage.originalPrice - activePackage.discountPrice) * safeQty;

    const receipt = {
      pickupCode: code,
      packageId: activePackage.id,
      packageName: activePackage.name,
      storeName: activePackage.storeName,
      location: activePackage.location,
      pickupTime: activePackage.pickupTime,
      quantity: safeQty,
      totalPrice,
      totalSaved,
      note: customerNote.trim(),
    };

    // Kurangi stok paket secara lokal
    setPackages((prev) =>
      prev.map((pkg) => {
        if (pkg.id !== activePackage.id) return pkg;
        const remainingStock = Math.max(0, pkg.stock - safeQty);
        const updatedStatus =
          remainingStock === 0
            ? 'Sudah Diambil'
            : remainingStock <= 3
              ? 'Hampir Habis'
              : 'Tersedia';
        return {
          ...pkg,
          stock: remainingStock,
          status: updatedStatus,
        };
      })
    );

    setOrderReceipt(receipt);
    setLastOrderBanner(receipt);
    setCopiedCode(false);
  };

  const handleCopyCode = async (code) => {
    try {
      await navigator.clipboard.writeText(code);
      setCopiedCode(true);
      setTimeout(() => setCopiedCode(false), 2500);
    } catch {
      setCopiedCode(false);
    }
  };

  const maxOrderableQty = activePackage
    ? Math.max(1, Math.min(activePackage.stock, 4))
    : 1;

  const isDapurRotiNona =
    activePackage && activePackage.partnerId === partnerProfile.id;

  return (
    <div className="bg-ivory text-gray-800 pb-16">
      {/* HEADER KATALOG SURPLUS */}
      <section className="bg-primary-soft/85 border-b border-emerald-900/10 py-10 sm:py-12">
        <div className="container-fit space-y-5">
          <div className="max-w-2xl space-y-2.5">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/90 border border-emerald-900/12 text-primary text-xs font-semibold uppercase tracking-wider">
              <Leaf className="w-3.5 h-3.5" />
              Belanja Lebih Hemat
            </span>
            <h1 className="font-heading text-3xl sm:text-4xl font-bold text-gray-900 tracking-tight">
              Surplus Makanan
            </h1>
            <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
              Temukan paket surplus makanan berkualitas dari toko lokal di
              sekitarmu. Saring berdasarkan kategori, jarak, harga, atau jadwal
              pengambilan.
            </p>
          </div>

          {/* Kotak Pencarian Lokasi / Nama Paket / Toko */}
          <form
            onSubmit={handleSearchSubmit}
            className="max-full bg-white border border-emerald-900/15 rounded-xl p-2 shadow-xs flex flex-col sm:flex-row items-stretch sm:items-center gap-2 focus-within:border-primary focus-within:ring-2 focus-within:ring-primary/20 transition-all"
          >
            <div className="flex items-center gap-2.5 flex-1 px-2.5 py-1.5">
              <MapPin className="w-5 h-5 text-primary shrink-0" />
              <input
                type="text"
                value={searchInput}
                onChange={(e) => setSearchInput(e.target.value)}
                aria-label="Cari kota, kecamatan, toko, atau nama paket"
                placeholder="Cari kecamatan, kota, atau nama makanan (mis. Coblong, Dago, Roti)"
                className="w-full bg-transparent text-sm text-gray-800 placeholder:text-gray-400 focus:outline-none"
              />
              {searchInput && (
                <button
                  type="button"
                  onClick={handleClearSearch}
                  aria-label="Bersihkan pencarian"
                  className="p-1 rounded-md text-gray-400 hover:text-gray-700 hover:bg-gray-100 transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>
            <Button
              type="submit"
              variant="primary"
              size="md"
              className="sm:px-5 shrink-0"
            >
              <Search className="w-4 h-4" />
              Cari Surplus
            </Button>
          </form>
        </div>
      </section>

      {/* KONTEN UTAMA: PANEL FILTER (KIRI) & GRID KATALOG (KANAN) */}
      <section className="container-fit pt-8 sm:pt-10">
        {/* Banner Kode Pengambilan Terakhir (jika pengguna baru saja memesan) */}
        {lastOrderBanner && (
          <div
            role="status"
            className="mb-6 bg-white border-2 border-primary/30 rounded-2xl p-4 sm:px-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-xs"
          >
            <div className="flex items-start sm:items-center gap-3.5">
              <span className="w-10 h-10 rounded-xl bg-primary-soft text-primary flex items-center justify-center shrink-0">
                <Ticket className="w-5 h-5" />
              </span>
              <div className="space-y-0.5">
                <p className="text-xs font-semibold uppercase tracking-wider text-primary">
                  Pesanan Aktif Kamu
                </p>
                <p className="text-sm text-gray-700">
                  <strong>
                    {lastOrderBanner.quantity}x {lastOrderBanner.packageName}
                  </strong>{' '}
                  di {lastOrderBanner.storeName} · Ambil pukul{' '}
                  <strong>{lastOrderBanner.pickupTime} WIB</strong>
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2.5 self-end sm:self-auto">
              <span className="px-3.5 py-1.5 rounded-lg bg-primary-soft border border-primary/25 font-heading font-bold text-primary tracking-wider text-sm">
                {lastOrderBanner.pickupCode}
              </span>
              <button
                type="button"
                onClick={() => setLastOrderBanner(null)}
                aria-label="Tutup pengingat kode pengambilan"
                className="p-1.5 rounded-lg text-gray-400 hover:text-gray-700 hover:bg-gray-100 transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* Tombol Toggle Filter untuk Layar Mobile */}
        <div className="lg:hidden mb-4 flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => setMobileFilterOpen((prev) => !prev)}
            aria-expanded={mobileFilterOpen}
            className={[
              'inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border text-sm font-medium transition-colors cursor-pointer',
              mobileFilterOpen || activeFilterCount > 0
                ? 'bg-primary-soft border-primary text-primary'
                : 'bg-white border-emerald-900/15 text-gray-700',
            ].join(' ')}
          >
            <SlidersHorizontal className="w-4 h-4" />
            <span>Filter Surplus</span>
            {activeFilterCount > 0 && (
              <span className="px-2 py-0.5 rounded-full bg-primary text-white text-xs font-semibold">
                {activeFilterCount}
              </span>
            )}
          </button>

          {activeFilterCount > 0 && (
            <button
              type="button"
              onClick={handleResetFilters}
              className="inline-flex items-center gap-1 text-xs font-semibold text-primary hover:text-primary-dark cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Reset Filter
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-start">
          {/* PANEL FILTER (KIRI — 3/12 Kolom Desktop) */}
          <aside
            aria-label="Filter katalog surplus makanan"
            className={[
              'lg:col-span-4 xl:col-span-3 bg-white border border-emerald-900/12 rounded-2xl p-5 sm:p-6 shadow-xs space-y-6 lg:sticky lg:top-24',
              mobileFilterOpen ? 'block' : 'hidden lg:block',
            ].join(' ')}
          >
            <div className="flex items-center justify-between gap-2 pb-4 border-b border-emerald-900/10">
              <div className="flex items-center gap-2">
                <SlidersHorizontal className="w-4 h-4 text-primary" />
                <h2 className="font-heading text-base font-bold text-gray-900">
                  Filter Pencarian
                </h2>
              </div>
              {activeFilterCount > 0 && (
                <button
                  type="button"
                  onClick={handleResetFilters}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-primary hover:text-primary-dark transition-colors cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  Reset
                </button>
              )}
            </div>

            {/* 1. Filter Kategori Makanan (Checkbox beraksen #2E7D32) */}
            <fieldset className="space-y-2.5">
              <legend className="font-heading text-sm font-semibold text-gray-900 mb-2">
                Kategori Makanan
              </legend>
              <div className="space-y-2">
                {categoryOptions.map((cat) => {
                  const isChecked = selectedCategories.includes(cat.name);
                  return (
                    <label
                      key={cat.name}
                      className={[
                        'flex items-center justify-between gap-2.5 px-3 py-2.5 rounded-xl border text-sm transition-colors cursor-pointer',
                        isChecked
                          ? 'border-primary bg-primary-light/70 text-primary font-medium'
                          : 'border-emerald-900/12 bg-ivory/50 text-gray-700 hover:border-primary/50',
                      ].join(' ')}
                    >
                      <span className="flex items-center gap-2.5">
                        <input
                          type="checkbox"
                          checked={isChecked}
                          onChange={() => toggleCategory(cat.name)}
                          className="w-4 h-4 rounded accent-primary cursor-pointer"
                        />
                        <span>{cat.name}</span>
                      </span>
                      <span
                        className={[
                          'px-2 py-0.5 rounded-full text-xs font-semibold',
                          isChecked
                            ? 'bg-primary text-white'
                            : 'bg-emerald-900/8 text-gray-600',
                        ].join(' ')}
                      >
                        {cat.count}
                      </span>
                    </label>
                  );
                })}
              </div>
            </fieldset>

            {/* 2. Filter Jarak Lokasi (Radio beraksen #2E7D32) */}
            <fieldset className="space-y-2.5 pt-4 border-t border-emerald-900/10">
              <legend className="font-heading text-sm font-semibold text-gray-900 mb-2">
                Jarak Maksimal
              </legend>
              <div className="space-y-2">
                {DISTANCE_OPTIONS.map((option) => {
                  const isSelected = selectedDistance === option.value;
                  return (
                    <label
                      key={option.value}
                      className={[
                        'flex items-center gap-2.5 px-3 py-2 rounded-xl border text-sm transition-colors cursor-pointer',
                        isSelected
                          ? 'border-primary bg-primary-light/70 text-primary font-medium'
                          : 'border-emerald-900/12 bg-ivory/50 text-gray-700 hover:border-primary/50',
                      ].join(' ')}
                    >
                      <input
                        type="radio"
                        name="distance-filter"
                        value={option.value}
                        checked={isSelected}
                        onChange={(e) => setSelectedDistance(e.target.value)}
                        className="w-4 h-4 accent-primary cursor-pointer"
                      />
                      <span>{option.label}</span>
                    </label>
                  );
                })}
              </div>
            </fieldset>

            {/* 3. Rentang Harga / Slider Harga Maksimal (beraksen #2E7D32) */}
            <div className="space-y-3 pt-4 border-t border-emerald-900/10">
              <div className="flex items-center justify-between gap-2">
                <label
                  htmlFor="price-range-slider"
                  className="font-heading text-sm font-semibold text-gray-900"
                >
                  Batas Harga
                </label>
                <span className="px-2.5 py-0.5 rounded-md bg-primary-light text-primary text-xs font-bold">
                  ≤ {formatRupiah(maxPrice)}
                </span>
              </div>

              <input
                id="price-range-slider"
                type="range"
                min={MIN_PRICE}
                max={MAX_PRICE}
                step={1000}
                value={maxPrice}
                onChange={(e) => setMaxPrice(Number(e.target.value))}
                className="w-full h-2 rounded-lg accent-primary cursor-pointer"
              />

              <div className="flex items-center justify-between text-xs text-gray-500">
                <span>{formatRupiah(MIN_PRICE)}</span>
                <span>{formatRupiah(MAX_PRICE)}</span>
              </div>
            </div>

            {/* 4. Filter Jam Pengambilan (Dropdown + Tombol Cepat beraksen #2E7D32) */}
            <div className="space-y-3 pt-4 border-t border-emerald-900/10">
              <label
                htmlFor="pickup-time-select"
                className="block font-heading text-sm font-semibold text-gray-900"
              >
                Jam Pengambilan
              </label>

              {/* Tombol Cepat Sesi Sore / Malam */}
              <div className="grid grid-cols-3 gap-1.5">
                {[
                  { id: 'all', label: 'Semua' },
                  { id: 'sore', label: 'Sore' },
                  { id: 'malam', label: 'Malam' },
                ].map((tab) => {
                  const active = selectedPickup === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setSelectedPickup(tab.id)}
                      className={[
                        'py-1.5 px-2 rounded-lg text-xs font-medium border transition-colors cursor-pointer',
                        active
                          ? 'bg-primary border-primary text-white shadow-xs'
                          : 'bg-ivory/60 border-emerald-900/12 text-gray-700 hover:border-primary/50',
                      ].join(' ')}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>

              {/* Dropdown Spesifik Jam Ambil */}
              <select
                id="pickup-time-select"
                value={selectedPickup}
                onChange={(e) => setSelectedPickup(e.target.value)}
                className={[
                  'w-full px-3 py-2.5 rounded-lg border text-sm transition-colors cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#2E7D32]/30',
                  selectedPickup !== 'all'
                    ? 'border-primary bg-primary-light/70 text-primary font-semibold'
                    : 'border-emerald-900/15 bg-white text-gray-700 hover:border-primary/50',
                ].join(' ')}
              >
                {PICKUP_OPTIONS.map((opt) => (
                  <option
                    key={opt.value}
                    value={opt.value}
                    className="bg-white text-gray-800 font-normal"
                  >
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>
          </aside>

          {/* GRID KATALOG PRODUK (KANAN — 9/12 Kolom Desktop) */}
          <div className="lg:col-span-8 xl:col-span-9 space-y-5">
            {/* Baris Informasi Jumlah Hasil & Pengurutan */}
            <div className="bg-white border border-emerald-900/12 rounded-2xl px-4 sm:px-5 py-3.5 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <p
                className="text-sm text-gray-700"
                aria-live="polite"
              >
                Menampilkan{' '}
                <strong className="font-heading font-bold text-gray-900">
                  {filteredPackages.length} paket surplus
                </strong>
                {searchQuery ? (
                  <span>
                    {' '}
                    untuk pencarian{' '}
                    <strong className="text-primary">
                      &ldquo;{searchQuery}&rdquo;
                    </strong>
                  </span>
                ) : null}
              </p>

              <div className="flex items-center gap-2.5">
                <label
                  htmlFor="catalog-sort"
                  className="text-xs font-medium text-gray-500 shrink-0"
                >
                  Urutkan:
                </label>
                <select
                  id="catalog-sort"
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className={[
                    'px-3 py-1.5 rounded-lg border text-xs sm:text-sm transition-colors cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#2E7D32]/30',
                    sortBy !== 'recommended'
                      ? 'border-primary bg-primary-light/70 text-primary font-semibold'
                      : 'border-emerald-900/15 bg-ivory/60 text-gray-700 hover:border-primary/50',
                  ].join(' ')}
                >
                  {SORT_OPTIONS.map((opt) => (
                    <option
                      key={opt.value}
                      value={opt.value}
                      className="bg-white text-gray-800 font-normal"
                    >
                      {opt.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Chip Filter Aktif */}
            {activeFilterCount > 0 && (
              <div className="flex flex-wrap items-center gap-2">
                {searchQuery && (
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary-soft text-primary text-xs font-medium border border-primary/20">
                    Kata kunci: {searchQuery}
                    <button
                      type="button"
                      onClick={handleClearSearch}
                      aria-label="Hapus filter kata kunci"
                      className="hover:text-primary-dark cursor-pointer"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  </span>
                )}

                {selectedCategories.map((cat) => (
                  <span
                    key={cat}
                    className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary-soft text-primary text-xs font-medium border border-primary/20"
                  >
                    {cat}
                    <button
                      type="button"
                      onClick={() => toggleCategory(cat)}
                      aria-label={`Hapus filter kategori ${cat}`}
                      className="hover:text-primary-dark cursor-pointer"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  </span>
                ))}

                {selectedDistance !== 'all' && (
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary-soft text-primary text-xs font-medium border border-primary/20">
                    ≤ {selectedDistance} km
                    <button
                      type="button"
                      onClick={() => setSelectedDistance('all')}
                      aria-label="Hapus filter jarak"
                      className="hover:text-primary-dark cursor-pointer"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  </span>
                )}

                {maxPrice < MAX_PRICE && (
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary-soft text-primary text-xs font-medium border border-primary/20">
                    Maks {formatRupiah(maxPrice)}
                    <button
                      type="button"
                      onClick={() => setMaxPrice(MAX_PRICE)}
                      aria-label="Hapus filter harga"
                      className="hover:text-primary-dark cursor-pointer"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  </span>
                )}

                {selectedPickup !== 'all' && (
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary-soft text-primary text-xs font-medium border border-primary/20">
                    {
                      PICKUP_OPTIONS.find((o) => o.value === selectedPickup)
                        ?.label
                    }
                    <button
                      type="button"
                      onClick={() => setSelectedPickup('all')}
                      aria-label="Hapus filter jam pengambilan"
                      className="hover:text-primary-dark cursor-pointer"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  </span>
                )}
              </div>
            )}

            {/* Daftar Kartu Produk atau State Kosong */}
            {filteredPackages.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
                {filteredPackages.map((item) => (
                  <ProductCard
                    key={item.id}
                    item={item}
                    onSelect={handleOpenModal}
                  />
                ))}
              </div>
            ) : (
              <div className="bg-white border border-emerald-900/12 rounded-2xl p-8 sm:p-12 text-center space-y-4 shadow-xs">
                <span className="w-14 h-14 rounded-2xl bg-primary-soft text-primary flex items-center justify-center mx-auto">
                  <ShoppingBag className="w-7 h-7" />
                </span>
                <div className="space-y-1.5 max-w-md mx-auto">
                  <h3 className="font-heading text-lg font-bold text-gray-900">
                    Belum Ada Paket yang Sesuai Filter
                  </h3>
                  <p className="text-sm text-gray-600 leading-relaxed">
                    Coba perluas jarak pencarian, naikkan batas harga, atau
                    reset filter untuk melihat seluruh paket surplus yang
                    tersedia hari ini.
                  </p>
                </div>
                <div>
                  <Button
                    variant="primary"
                    size="md"
                    onClick={handleResetFilters}
                  >
                    <RotateCcw className="w-4 h-4" />
                    Tampilkan Semua Surplus
                  </Button>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* MODAL DETAIL PRODUK & PEMESANAN (KODE PENGAMBILAN FS-XXXX) */}
      {activePackage && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="surplus-modal-title"
          onClick={handleCloseModal}
          className="fixed inset-0 z-50 bg-black/55 backdrop-blur-xs flex items-center justify-center p-3 sm:p-5 overflow-y-auto"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-3xl max-h-[90dvh] overflow-y-auto bg-white border border-emerald-900/15 rounded-2xl shadow-xl"
          >
            {/* Tombol Tutup Modal */}
            <button
              type="button"
              onClick={handleCloseModal}
              aria-label="Tutup detail produk"
              className="absolute top-3.5 right-3.5 z-20 w-9 h-9 rounded-full bg-ivory/95 border border-emerald-900/15 text-gray-700 hover:text-primary hover:bg-white flex items-center justify-center shadow-xs transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            {orderReceipt ? (
              /* TAMPILAN KONFIRMASI KODE PENGAMBILAN FS-XXXX */
              <div className="p-6 sm:p-8 space-y-6">
                <div className="text-center space-y-2 pt-2">
                  <span className="w-14 h-14 rounded-full bg-primary-soft text-primary flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-8 h-8" />
                  </span>
                  <h2
                    id="surplus-modal-title"
                    className="font-heading text-2xl font-bold text-gray-900"
                  >
                    Pesanan Berhasil Dibuat!
                  </h2>
                  <p className="text-sm text-gray-600 max-w-md mx-auto">
                    Tunjukkan kode pengambilan di bawah ini kepada petugas mitra
                    saat kamu datang mengambil pesanan.
                  </p>
                </div>

                {/* Kotak Tiket Kode Pengambilan FS-XXXX */}
                <div className="bg-ivory border-2 border-dashed border-primary rounded-2xl p-5 sm:p-6 text-center space-y-3">
                  <span className="text-xs font-semibold uppercase tracking-widest text-gray-500 block">
                    Kode Pengambilan Pesanan
                  </span>
                  <p className="font-heading text-3xl sm:text-4xl font-bold tracking-wider text-primary">
                    {orderReceipt.pickupCode}
                  </p>
                  <div className="flex justify-center">
                    <button
                      type="button"
                      onClick={() => handleCopyCode(orderReceipt.pickupCode)}
                      className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-white border border-primary/30 text-xs font-semibold text-primary hover:bg-primary-soft transition-colors cursor-pointer"
                    >
                      {copiedCode ? (
                        <>
                          <Check className="w-3.5 h-3.5" />
                          <span>Kode Tersalin</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" />
                          <span>Salin Kode</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>

                {/* Rincian Pesanan */}
                <div className="bg-gray-50/80 border border-emerald-900/10 rounded-xl p-4 sm:p-5 space-y-3 text-sm">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-gray-500">Paket Dipesan</span>
                    <strong className="text-gray-900 text-right">
                      {orderReceipt.quantity}x {orderReceipt.packageName}
                    </strong>
                  </div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-gray-500">Toko Mitra</span>
                    <strong className="text-gray-900 text-right">
                      {orderReceipt.storeName} ({orderReceipt.location})
                    </strong>
                  </div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-gray-500">Jadwal Pengambilan</span>
                    <strong className="text-primary text-right">
                      Hari ini, {orderReceipt.pickupTime} WIB
                    </strong>
                  </div>
                  {orderReceipt.note && (
                    <div className="flex items-start justify-between gap-4">
                      <span className="text-gray-500 shrink-0">Catatan</span>
                      <span className="text-gray-700 text-right">
                        {orderReceipt.note}
                      </span>
                    </div>
                  )}
                  <div className="pt-3 border-t border-emerald-900/10 flex items-center justify-between gap-2">
                    <span className="font-medium text-gray-700">
                      Total Pembayaran di Tempat / QRIS
                    </span>
                    <div className="text-right">
                      <strong className="font-heading text-lg font-bold text-primary block">
                        {formatRupiah(orderReceipt.totalPrice)}
                      </strong>
                      <span className="text-xs font-medium text-emerald-700">
                        Hemat {formatRupiah(orderReceipt.totalSaved)}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Info Dampak Lingkungan */}
                <div className="bg-primary-soft/80 border border-primary/20 rounded-xl p-4 flex items-start gap-3 text-xs sm:text-sm text-gray-700">
                  <Leaf className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                  <p>
                    Terima kasih! Dengan pesanan ini, kamu ikut menyelamatkan{' '}
                    <strong>{orderReceipt.quantity} paket makanan</strong> layak
                    konsumsi agar tidak berakhir menjadi limbah pangan.
                  </p>
                </div>

                <div className="flex flex-col sm:flex-row gap-3">
                  <Button
                    variant="primary"
                    size="lg"
                    fullWidth
                    onClick={handleCloseModal}
                  >
                    Selesai & Kembali ke Katalog
                  </Button>
                </div>
              </div>
            ) : (
              /* TAMPILAN DETAIL PRODUK & FORM PEMESANAN */
              <div>
                {/* Gambar Header Produk */}
                <div className="relative h-52 sm:h-64 w-full bg-primary-soft flex items-center justify-center text-primary overflow-hidden">
                  <ShoppingBag
                    className="w-14 h-14 opacity-40"
                    aria-hidden="true"
                  />
                  {!modalImgFailed && activePackage.image && (
                    <img
                      src={activePackage.image}
                      alt={activePackage.name}
                      onError={() => setModalImgFailed(true)}
                      className="absolute inset-0 w-full h-full object-cover"
                    />
                  )}
                  <div className="absolute inset-0 bg-linear-to-t from-black/45 via-transparent to-transparent" />

                  <div className="absolute top-3.5 left-4 flex items-center gap-2">
                    <span className="px-3 py-1 rounded-md bg-primary text-white text-xs font-semibold shadow-xs">
                      Hemat {activePackage.discountPercent}%
                    </span>
                    <StatusBadge
                      status={activePackage.status}
                      className="bg-ivory/95 backdrop-blur-xs shadow-xs"
                    />
                  </div>

                  <div className="absolute bottom-3.5 left-4 right-4 flex items-end justify-between gap-2 text-white">
                    <span className="px-2.5 py-1 rounded-md bg-black/45 backdrop-blur-xs text-xs font-medium">
                      {activePackage.category}
                    </span>
                  </div>
                </div>

                <div className="p-5 sm:p-7 space-y-6">
                  {/* Judul Paket & Harga */}
                  <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                    <div className="space-y-1">
                      <p className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-primary">
                        <Store className="w-4 h-4" />
                        <span>{activePackage.storeName}</span>
                      </p>
                      <h2
                        id="surplus-modal-title"
                        className="font-heading text-2xl sm:text-3xl font-bold text-gray-900 leading-tight"
                      >
                        {activePackage.name}
                      </h2>
                    </div>

                    <div className="sm:text-right shrink-0">
                      <div className="flex sm:justify-end items-baseline gap-2">
                        <span className="font-heading text-2xl font-bold text-primary">
                          {formatRupiah(activePackage.discountPrice)}
                        </span>
                        <span className="text-sm text-gray-400 line-through">
                          {formatRupiah(activePackage.originalPrice)}
                        </span>
                      </div>
                      <span className="inline-block mt-0.5 px-2 py-0.5 rounded bg-accent-soft text-amber-900 text-xs font-semibold">
                        per paket
                      </span>
                    </div>
                  </div>

                  {/* 3 Info Ringkas (Waktu Ambil, Lokasi & Jarak, Ketersediaan) */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <div className="flex items-start gap-2.5 p-3.5 rounded-xl bg-ivory border border-emerald-900/12">
                      <Clock className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                      <div>
                        <span className="block text-xs text-gray-500">
                          Waktu Ambil
                        </span>
                        <strong className="text-xs sm:text-sm font-semibold text-gray-900">
                          {activePackage.pickupTime} WIB
                        </strong>
                      </div>
                    </div>

                    <div className="flex items-start gap-2.5 p-3.5 rounded-xl bg-ivory border border-emerald-900/12">
                      <MapPin className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                      <div>
                        <span className="block text-xs text-gray-500">
                          Lokasi ({activePackage.distanceLabel})
                        </span>
                        <strong className="text-xs sm:text-sm font-semibold text-gray-900">
                          {activePackage.location}
                        </strong>
                      </div>
                    </div>

                    <div className="flex items-start gap-2.5 p-3.5 rounded-xl bg-ivory border border-emerald-900/12">
                      <Package className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                      <div>
                        <span className="block text-xs text-gray-500">
                          Ketersediaan
                        </span>
                        <strong className="text-xs sm:text-sm font-semibold text-gray-900">
                          {activePackage.stock > 0
                            ? `${activePackage.stock} paket tersisa`
                            : 'Stok habis'}
                        </strong>
                      </div>
                    </div>
                  </div>

                  {/* Deskripsi & Rincian Isi Paket */}
                  <div className="space-y-4 pt-2 border-t border-emerald-900/10">
                    <p className="text-sm text-gray-600 leading-relaxed">
                      {activePackage.description}
                    </p>

                    <div className="space-y-2.5">
                      <h3 className="font-heading text-sm font-bold text-gray-900">
                        Perkiraan Isi Paket
                      </h3>
                      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        {activePackage.contents?.map((contentItem) => (
                          <li
                            key={contentItem}
                            className="flex items-center gap-2 text-sm text-gray-700 bg-primary-soft/45 border border-emerald-900/8 rounded-lg px-3 py-2"
                          >
                            <span className="w-5 h-5 rounded-full bg-primary text-white flex items-center justify-center shrink-0">
                              <Check className="w-3 h-3 stroke-[2.5]" />
                            </span>
                            <span>{contentItem}</span>
                          </li>
                        ))}
                      </ul>
                      <p className="text-xs text-gray-500">
                        * Isi paket dapat sedikit menyesuaikan ketersediaan
                        surplus harian yang segar dan layak konsumsi di toko.
                      </p>
                    </div>
                  </div>

                  {/* Profil Toko Mitra */}
                  <div className="p-4 rounded-xl bg-ivory border border-emerald-900/12 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div className="flex items-start gap-3">
                      <span className="w-10 h-10 rounded-xl bg-primary-soft text-primary flex items-center justify-center shrink-0">
                        <Store className="w-5 h-5" />
                      </span>
                      <div className="space-y-0.5">
                        <div className="flex flex-wrap items-center gap-2">
                          <h3 className="font-heading text-sm font-bold text-gray-900">
                            {activePackage.storeName}
                          </h3>
                          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-primary-soft text-primary text-[11px] font-semibold">
                            <ShieldCheck className="w-3 h-3" />
                            Mitra Terverifikasi
                          </span>
                        </div>
                        <p className="text-xs text-gray-600">
                          {isDapurRotiNona
                            ? partnerProfile.address
                            : `Mitra kuliner lokal di area ${activePackage.location}`}
                        </p>
                      </div>
                    </div>

                    <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-accent-soft/80 border border-amber-300/60 text-amber-950 text-xs font-semibold self-start sm:self-auto shrink-0">
                      <Star className="w-3.5 h-3.5 fill-accent text-accent" />
                      <span>{activePackage.rating}</span>
                      <span className="text-amber-800/80 font-normal">
                        {isDapurRotiNona
                          ? `(${partnerProfile.reviewCount} ulasan)`
                          : '(Ulasan komunitas)'}
                      </span>
                    </div>
                  </div>

                  {/* Pengatur Jumlah Pesan & Tombol Pesan */}
                  <div className="pt-4 border-t border-emerald-900/10 space-y-4">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                      <div>
                        <span className="block font-heading text-sm font-bold text-gray-900">
                          Jumlah Paket
                        </span>
                        <span className="text-xs text-gray-500">
                          {activePackage.stock > 0
                            ? `Maksimal ${maxOrderableQty} paket per pesanan`
                            : 'Paket ini sudah habis dipesan'}
                        </span>
                      </div>

                      <div className="inline-flex items-center rounded-lg border border-emerald-900/20 bg-ivory overflow-hidden self-start sm:self-auto">
                        <button
                          type="button"
                          disabled={
                            activePackage.stock <= 0 || quantity <= 1
                          }
                          onClick={() =>
                            setQuantity((prev) => Math.max(1, prev - 1))
                          }
                          aria-label="Kurangi jumlah paket"
                          className="w-10 h-10 flex items-center justify-center text-primary hover:bg-primary-soft disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer"
                        >
                          <Minus className="w-4 h-4" />
                        </button>
                        <output
                          aria-live="polite"
                          className="min-w-11 text-center font-heading font-bold text-sm text-gray-900"
                        >
                          {activePackage.stock > 0 ? quantity : 0}
                        </output>
                        <button
                          type="button"
                          disabled={
                            activePackage.stock <= 0 ||
                            quantity >= maxOrderableQty
                          }
                          onClick={() =>
                            setQuantity((prev) =>
                              Math.min(maxOrderableQty, prev + 1)
                            )
                          }
                          aria-label="Tambah jumlah paket"
                          className="w-10 h-10 flex items-center justify-center text-primary hover:bg-primary-soft disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer"
                        >
                          <Plus className="w-4 h-4" />
                        </button>
                      </div>
                    </div>

                    {authUser ? (
                      <div>
                        <label
                          htmlFor="pickup-note"
                          className="block text-xs font-medium text-gray-600 mb-1.5"
                        >
                          Catatan untuk mitra (opsional)
                        </label>
                        <input
                          id="pickup-note"
                          type="text"
                          value={customerNote}
                          onChange={(e) => setCustomerNote(e.target.value)}
                          disabled={activePackage.stock <= 0}
                          placeholder="Contoh: Saya bawa tas belanja sendiri, ambil pukul 18.00"
                          className="w-full px-3.5 py-2.5 rounded-lg border border-emerald-900/15 bg-white text-sm text-gray-800 placeholder:text-gray-400 focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 disabled:bg-gray-100"
                        />
                      </div>
                    ) : (
                      activePackage.stock > 0 && (
                        <div
                          role="status"
                          className="p-3.5 rounded-xl bg-accent-soft/75 border border-amber-300/70 flex items-start gap-3 text-xs sm:text-sm text-amber-950"
                        >
                          <Lock className="w-4 h-4 text-amber-800 shrink-0 mt-0.5" />
                          <p className="leading-relaxed">
                            <strong>Perlu akun untuk membeli.</strong> Silakan
                            masuk atau daftar akun terlebih dahulu sebelum
                            memesan paket surplus makanan ini.
                          </p>
                        </div>
                      )
                    )}

                    {/* Ringkasan Total & Tombol Aksi Utama */}
                    <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                      <div>
                        <span className="text-xs text-gray-500 block">
                          Total Estimasi Bayar
                        </span>
                        <div className="flex items-baseline gap-2">
                          <strong className="font-heading text-2xl font-bold text-primary">
                            {formatRupiah(
                              activePackage.stock > 0
                                ? activePackage.discountPrice * quantity
                                : 0
                            )}
                          </strong>
                          {activePackage.stock > 0 && (
                            <span className="text-xs font-medium text-emerald-700">
                              (Hemat{' '}
                              {formatRupiah(
                                (activePackage.originalPrice -
                                  activePackage.discountPrice) *
                                  quantity
                              )}
                              )
                            </span>
                          )}
                        </div>
                      </div>

                      {activePackage.stock <= 0 ? (
                        <Button
                          variant="primary"
                          size="lg"
                          disabled
                          className="sm:min-w-60"
                        >
                          <ShoppingBag className="w-4 h-4" />
                          Stok Habis
                        </Button>
                      ) : authUser ? (
                        <Button
                          variant="primary"
                          size="lg"
                          onClick={handlePlaceOrder}
                          className="sm:min-w-60"
                        >
                          <ShoppingBag className="w-4 h-4" />
                          {`Pesan ${quantity} Paket Sekarang`}
                        </Button>
                      ) : (
                        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5">
                          <Button
                            variant="secondary"
                            size="md"
                            onClick={() =>
                              navigate(buildAuthRedirectUrl('/register'))
                            }
                          >
                            <UserPlus className="w-4 h-4" />
                            Daftar Akun
                          </Button>
                          <Button
                            variant="primary"
                            size="md"
                            onClick={() =>
                              navigate(buildAuthRedirectUrl('/login'))
                            }
                          >
                            <LogIn className="w-4 h-4" />
                            Masuk untuk Membeli
                          </Button>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
