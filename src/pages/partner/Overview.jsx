import { useEffect, useState } from 'react';
import { Link, useNavigate, useOutletContext } from 'react-router-dom';
import {
  ArrowRight,
  CheckCircle2,
  HeartHandshake,
  Leaf,
  Package,
  Plus,
  ShoppingBag,
  Wallet,
  X,
} from 'lucide-react';
import Button from '../../components/ui/Button';
import StatusBadge from '../../components/ui/StatusBadge';
import {
  partnerOrders as fallbackOrders,
  partnerOverviewMetrics,
  partnerProfile as fallbackProfile,
  surplusPackages,
} from '../../data/mockData';

const FALLBACK_ITEMS = surplusPackages.filter(
  (pkg) => pkg.partnerId === fallbackProfile.id
);

function formatRpSpace(amount) {
  return `Rp ${Number(amount || 0).toLocaleString('id-ID')}`;
}

function getInitials(name = '') {
  return name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0])
    .join('')
    .toUpperCase();
}

export default function Overview() {
  const navigate = useNavigate();
  const outletContext = useOutletContext() || {};

  const [localItems, setLocalItems] = useState(FALLBACK_ITEMS);
  const [localAddedStock, setLocalAddedStock] = useState(0);

  const profile = outletContext.profile || fallbackProfile;
  const items = outletContext.partnerItems || localItems;
  const orders = outletContext.orders || fallbackOrders;
  const addedStockCount =
    outletContext.addedStockCount !== undefined
      ? outletContext.addedStockCount
      : localAddedStock;

  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [formValues, setFormValues] = useState({
    name: '',
    stock: '',
    price: '',
  });
  const [formError, setFormError] = useState('');
  const [notice, setNotice] = useState('');

  // Tutup modal dengan tombol Escape
  useEffect(() => {
    if (!isAddModalOpen) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setIsAddModalOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isAddModalOpen]);

  const openAddModal = () => {
    setFormError('');
    setIsAddModalOpen(true);
  };

  const closeAddModal = () => {
    setIsAddModalOpen(false);
    setFormError('');
  };

  const handleInputChange = (event) => {
    const { name, value } = event.target;
    setFormValues((prev) => ({ ...prev, [name]: value }));
    if (formError) setFormError('');
  };

  const handleAddFoodSubmit = (event) => {
    event.preventDefault();

    const trimmedName = formValues.name.trim();
    const numericStock = Number(formValues.stock);
    const numericPrice = Number(formValues.price);

    if (!trimmedName) {
      setFormError('Mohon isi nama makanan atau paket terlebih dahulu.');
      return;
    }
    if (!Number.isFinite(numericStock) || numericStock < 1) {
      setFormError('Jumlah tersedia minimal 1 paket.');
      return;
    }
    if (!Number.isFinite(numericPrice) || numericPrice < 1000) {
      setFormError('Harga paket minimal Rp 1.000.');
      return;
    }

    if (outletContext.addPartnerItem) {
      outletContext.addPartnerItem({
        name: trimmedName,
        stock: numericStock,
        price: numericPrice,
      });
    } else {
      const partnerStatus = numericStock <= 3 ? 'Hampir Habis' : 'Aktif';
      const newItem = {
        id: `sp-local-${Date.now()}`,
        name: trimmedName,
        storeName: profile.restaurantName,
        partnerId: profile.id,
        discountPrice: numericPrice,
        stock: numericStock,
        pickupTime: '17.00–20.00',
        partnerStatus,
        image:
          'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=800&q=80',
      };
      setLocalItems((prev) => [newItem, ...prev]);
      setLocalAddedStock((prev) => prev + numericStock);
    }

    setFormValues({ name: '', stock: '', price: '' });
    setIsAddModalOpen(false);
    setNotice(
      `"${trimmedName}" (${numericStock} paket • ${formatRpSpace(
        numericPrice
      )}) berhasil ditambahkan ke List Makanan.`
    );
  };

  const monthlySaved = partnerOverviewMetrics.monthlyPortionsSaved;
  const monthlyTarget = partnerOverviewMetrics.monthlyPortionsTarget;
  const progressPercentage = Math.min(
    100,
    Math.round((monthlySaved / monthlyTarget) * 100)
  );

  const metrics = [
    {
      id: 'orders-today',
      label: 'Pesanan Hari Ini',
      value: partnerOverviewMetrics.ordersToday,
      note: `${orders.filter((o) => o.status === 'Baru').length} pesanan baru menunggu`,
      icon: ShoppingBag,
      iconBg: 'bg-primary-soft text-primary',
    },
    {
      id: 'packages-available',
      label: 'Paket Tersedia',
      value: partnerOverviewMetrics.packagesAvailable + addedStockCount,
      note: `${items.length} jenis paket aktif`,
      icon: Package,
      iconBg: 'bg-amber-100/80 text-amber-700',
    },
    {
      id: 'portions-saved',
      label: 'Porsi Terselamatkan',
      value: partnerOverviewMetrics.portionsSavedToday,
      icon: HeartHandshake,
      iconBg: 'bg-emerald-100 text-primary',
    },
    {
      id: 'revenue-today',
      label: 'Pendapatan Hari Ini',
      value: formatRpSpace(partnerOverviewMetrics.revenueToday),
      note: `Diperbarui ${partnerOverviewMetrics.lastUpdated.toLowerCase()}`,
      icon: Wallet,
      iconBg: 'bg-primary text-white',
    },
  ];

  const recentOrders = [...orders].sort((a, b) => {
    if (a.customerName === 'Akhsan Faiz') return -1;
    if (b.customerName === 'Akhsan Faiz') return 1;
    return 0;
  });

  return (
    <div className="space-y-6">
      {/* Header Sambutan Mitra */}
      <section className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-primary">
            SELAMAT DATANG KEMBALI
          </p>
          <h1 className="mt-1 text-2xl sm:text-3xl font-bold text-gray-900 tracking-tight">
            Halo, Mitra {profile.restaurantName}
          </h1>
          <p className="mt-1 text-sm text-gray-600">
            Pantau ringkasan paket surplus harian, pesanan masuk, dan kontribusi penyelamatan pangan tokomu.
          </p>
        </div>

        <div className="shrink-0">
          <Button variant="primary" size="md" onClick={openAddModal}>
            <Plus className="w-4 h-4 stroke-[2.5]" />
            <span>Tambah Makanan</span>
          </Button>
        </div>
      </section>

      {/* Banner Notifikasi Sukses */}
      {notice && (
        <div
          role="status"
          className="flex items-center justify-between gap-3 px-4 py-3 rounded-xl bg-emerald-50 border border-emerald-200 text-sm text-primary font-medium shadow-2xs"
        >
          <div className="flex items-center gap-2.5">
            <CheckCircle2 className="w-4.5 h-4.5 text-primary shrink-0" />
            <span>{notice}</span>
          </div>
          <button
            type="button"
            onClick={() => setNotice('')}
            aria-label="Tutup pemberitahuan"
            className="p-1 rounded-md text-primary/70 hover:text-primary hover:bg-emerald-100 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* 4 Kartu Metrik Harian */}
      <section
        aria-label="Metrik performa hari ini"
        className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4"
      >
        {metrics.map((metric) => {
          const IconComponent = metric.icon;
          return (
            <article
              key={metric.id}
              className="bg-white rounded-xl border border-emerald-900/10 p-4 sm:p-5 shadow-2xs flex items-start gap-3.5 transition-shadow duration-200 hover:shadow-sm"
            >
              <div
                className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 ${metric.iconBg}`}
              >
                <IconComponent className="w-5 h-5" />
              </div>
              <div className="min-w-0">
                <p className="text-xs font-medium text-gray-500">
                  {metric.label}
                </p>
                <p className="mt-1 font-heading text-xl sm:text-2xl font-bold text-gray-900 leading-tight">
                  {metric.value}
                </p>
                <p className="mt-1 text-xs text-gray-500 truncate">
                  {metric.note}
                </p>
              </div>
            </article>
          );
        })}
      </section>

      {/* Banner Dampak Bulanan + Progress Bar */}
      <section
        aria-label="Dampak penyelamatan pangan bulan ini"
        className="bg-white rounded-2xl border border-emerald-900/12 p-5 sm:p-6 shadow-2xs relative overflow-hidden"
      >
        <div
          className="absolute inset-y-0 left-0 w-1.5 bg-primary"
          aria-hidden="true"
        />
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5 pl-2">
          <div className="flex items-start sm:items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-primary-soft text-primary flex items-center justify-center shrink-0 border border-emerald-200/70">
              <Leaf className="w-6 h-6" />
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-primary">
                DAMPAK TOKOMU BULAN INI
              </p>
              <h2 className="mt-1 text-lg sm:text-xl font-bold text-gray-900">
                {monthlySaved} Porsi Berhasil Diselamatkan
              </h2>
            </div>
          </div>

          {/* Progress Bar Target Bulanan */}
          <div className="lg:w-80 shrink-0 bg-ivory rounded-xl p-3.5 border border-emerald-900/10 space-y-2">
            <div className="flex items-center justify-between text-xs font-medium">
              <span className="text-gray-700">Target Bulanan</span>
              <span className="font-semibold text-primary">
                {monthlySaved} / {monthlyTarget} Porsi ({progressPercentage}%)
              </span>
            </div>
            <div
              role="progressbar"
              aria-valuenow={monthlySaved}
              aria-valuemin={0}
              aria-valuemax={monthlyTarget}
              aria-label="Progres target porsi diselamatkan bulan ini"
              className="w-full h-2.5 bg-emerald-950/10 rounded-full overflow-hidden"
            >
              <div
                className="h-full bg-primary rounded-full transition-all duration-500"
                style={{ width: `${progressPercentage}%` }}
              />
            </div>
            <p className="text-[11px] text-gray-500">
              Tersisa {Math.max(0, monthlyTarget - monthlySaved)} porsi lagi untuk mencapai target bulan ini.
            </p>
          </div>
        </div>
      </section>

      {/* Area Bawah (2 Kolom): List Makanan & Pesanan Terbaru */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Kolom Kiri: List Makanan */}
        <section
          aria-labelledby="food-list-heading"
          className="lg:col-span-7 bg-white rounded-2xl border border-emerald-900/10 p-5 sm:p-6 shadow-2xs space-y-4"
        >
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <h2
                id="food-list-heading"
                className="text-lg font-bold text-gray-900"
              >
                List Makanan
              </h2>
              <p className="text-xs sm:text-sm text-gray-500 mt-0.5">
                Daftar paket surplus yang sedang aktif ditampilkan ke konsumen.
              </p>
            </div>

            <button
              type="button"
              onClick={openAddModal}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold text-primary bg-primary-soft/80 hover:bg-primary-soft transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40"
            >
              <span>Tambah Baru</span>
              <Plus className="w-3.5 h-3.5 stroke-[2.5]" />
            </button>
          </div>

          <div className="divide-y divide-gray-100">
            {items.map((item) => (
              <article
                key={item.id}
                className="py-3.5 first:pt-1 last:pb-1 flex items-center justify-between gap-3.5"
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-12 h-12 rounded-xl object-cover border border-emerald-900/10 shrink-0 bg-ivory"
                  />
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="text-sm font-semibold text-gray-900 truncate">
                        {item.name}
                      </h3>
                      <StatusBadge
                        status={item.partnerStatus || (item.stock <= 3 ? 'Hampir Habis' : 'Aktif')}
                      />
                    </div>
                    <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-0.5 text-xs text-gray-600">
                      <span className="font-semibold text-primary">
                        {formatRpSpace(item.discountPrice)}
                      </span>
                      <span className="text-gray-300" aria-hidden="true">
                        •
                      </span>
                      <span>{item.stock} Paket tersisa</span>
                    </div>
                  </div>
                </div>

                <Button
                  variant="secondary"
                  size="sm"
                  onClick={() => navigate('/mitra/surplus')}
                  className="shrink-0 rounded-full px-4"
                >
                  Kelola
                </Button>
              </article>
            ))}
          </div>
        </section>

        {/* Kolom Kanan: Pesanan Terbaru */}
        <section
          aria-labelledby="recent-orders-heading"
          className="lg:col-span-5 bg-white rounded-2xl border border-emerald-900/10 p-5 sm:p-6 shadow-2xs space-y-4"
        >
          <div className="flex items-center justify-between gap-3">
            <div>
              <h2
                id="recent-orders-heading"
                className="text-lg font-bold text-gray-900"
              >
                Pesanan Terbaru
              </h2>
              <p className="text-xs sm:text-sm text-gray-500 mt-0.5">
                 Aktivitas pemesanan konsumen hari ini.
              </p>
            </div>

            <span className="inline-flex items-center px-3 py-1 rounded-full bg-ivory border border-emerald-900/15 text-xs font-semibold text-primary shrink-0">
              {orders.length} Pesanan
            </span>
          </div>

          <div className="divide-y divide-gray-100">
            {recentOrders.slice(0, 5).map((order) => {
              const cleanTime = (order.orderTime || '').replace(' WIB', '');
              return (
                <article
                  key={order.id}
                  className="py-3 first:pt-1 last:pb-1 flex items-center justify-between gap-3"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-10 h-10 rounded-xl bg-amber-100/80 text-amber-800 font-heading text-xs font-bold flex items-center justify-center shrink-0 border border-amber-200/70">
                      {getInitials(order.customerName)}
                    </div>
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <p className="text-sm font-semibold text-gray-900 truncate">
                          {order.customerName}
                        </p>
                        {order.status === 'Baru' && (
                          <span className="px-1.5 py-0.5 rounded text-[10px] font-semibold bg-amber-100 text-amber-800">
                            Baru
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-gray-600 truncate mt-0.5">
                        {order.itemsSummary}
                      </p>
                    </div>
                  </div>

                  <time className="text-xs font-medium text-gray-500 shrink-0">
                    {cleanTime}
                  </time>
                </article>
              );
            })}
          </div>

          <div className="pt-2 border-t border-gray-100">
            <Link
              to="/mitra/pesanan"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary hover:text-primary-dark transition-colors"
            >
              <span>Lihat semua pesanan</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </section>
      </div>

      {/* Modal Mini "Tambah Makanan" */}
      {isAddModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/45 backdrop-blur-[2px]"
          onClick={closeAddModal}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="modal-add-food-title"
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg bg-white rounded-2xl border border-emerald-900/12 shadow-xl p-5 sm:p-6 space-y-5"
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <h2
                  id="modal-add-food-title"
                  className="text-lg sm:text-xl font-bold text-gray-900"
                >
                  Tambah Makanan
                </h2>
                <p className="text-xs sm:text-sm text-gray-500 mt-0.5">
                  Publikasikan paket surplus baru ke daftar makanan aktif tokomu.
                </p>
              </div>
              <button
                type="button"
                onClick={closeAddModal}
                aria-label="Tutup modal tambah makanan"
                className="p-1.5 rounded-lg text-gray-400 hover:text-gray-700 hover:bg-gray-100 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {formError && (
              <p
                role="alert"
                className="px-3.5 py-2.5 rounded-lg bg-red-50 border border-red-200 text-xs font-medium text-red-700"
              >
                {formError}
              </p>
            )}

            <form onSubmit={handleAddFoodSubmit} className="space-y-4">
              <div>
                <label
                  htmlFor="food-name"
                  className="block text-xs font-semibold text-gray-700 mb-1.5"
                >
                  Nama Makanan/Paket
                </label>
                <input
                  id="food-name"
                  name="name"
                  type="text"
                  required
                  autoFocus
                  value={formValues.name}
                  onChange={handleInputChange}
                  placeholder="Contoh: Paket Roti Sore"
                  className="w-full px-3.5 py-2.5 rounded-lg border border-gray-300 bg-ivory/50 text-sm text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-primary/35 focus:border-primary"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="food-stock"
                    className="block text-xs font-semibold text-gray-700 mb-1.5"
                  >
                    Jumlah Tersedia
                  </label>
                  <input
                    id="food-stock"
                    name="stock"
                    type="number"
                    min="1"
                    required
                    value={formValues.stock}
                    onChange={handleInputChange}
                    placeholder="Contoh: 8"
                    className="w-full px-3.5 py-2.5 rounded-lg border border-gray-300 bg-ivory/50 text-sm text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-primary/35 focus:border-primary"
                  />
                </div>

                <div>
                  <label
                    htmlFor="food-price"
                    className="block text-xs font-semibold text-gray-700 mb-1.5"
                  >
                    Harga (Rp)
                  </label>
                  <input
                    id="food-price"
                    name="price"
                    type="number"
                    min="1000"
                    step="500"
                    required
                    value={formValues.price}
                    onChange={handleInputChange}
                    placeholder="Contoh: 25000"
                    className="w-full px-3.5 py-2.5 rounded-lg border border-gray-300 bg-ivory/50 text-sm text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-primary/35 focus:border-primary"
                  />
                </div>
              </div>

              <div className="pt-2 flex items-center justify-end gap-2.5">
                <Button
                  type="button"
                  variant="secondary"
                  size="md"
                  onClick={closeAddModal}
                >
                  Batal
                </Button>
                <Button type="submit" variant="primary" size="md">
                  Tambah
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
