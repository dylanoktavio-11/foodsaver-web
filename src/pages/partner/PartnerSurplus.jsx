import { useEffect, useState } from 'react';
import { useOutletContext } from 'react-router-dom';
import {
  AlertTriangle,
  CheckCircle2,
  Clock,
  Package,
  Pencil,
  Plus,
  ShoppingBag,
  Trash2,
  X,
} from 'lucide-react';
import Button from '../../components/ui/Button';
import StatusBadge from '../../components/ui/StatusBadge';
import {
  partnerOverviewMetrics,
  partnerProfile as fallbackProfile,
  partnerSurplusCatalog,
} from '../../data/mockData';

const PICKUP_PRESETS = [
  '15.00–18.00',
  '17.00–20.00',
  '18.30–20.30',
  '19.00–21.00',
];

const DEFAULT_FORM = {
  name: '',
  stock: '',
  price: '',
  pickupTime: '17.00–20.00',
};

function formatRpCompact(amount) {
  return `Rp${Number(amount || 0).toLocaleString('id-ID')}`;
}

function resolvePartnerStatus(stock) {
  return Number(stock) <= 3 ? 'Hampir Habis' : 'Aktif';
}

function getCurrentWibLabel() {
  try {
    const now = new Date();
    const hours = String(now.getHours()).padStart(2, '0');
    const minutes = String(now.getMinutes()).padStart(2, '0');
    return `hari ini, ${hours}.${minutes} WIB`;
  } catch {
    return 'hari ini, 10.45 WIB';
  }
}

export default function PartnerSurplus() {
  const outletContext = useOutletContext() || {};

  const [localItems, setLocalItems] = useState(partnerSurplusCatalog);
  const profile = outletContext.profile || fallbackProfile;

  const sourceItems = outletContext.partnerItems || localItems;
  const catalogItems = outletContext.partnerItems
    ? sourceItems.filter((item) => item.showInPartnerCatalog !== false)
    : sourceItems;

  const [lastUpdated, setLastUpdated] = useState(() =>
    (partnerOverviewMetrics.lastUpdated || 'Hari ini, 10.45 WIB').toLowerCase()
  );
  const [notice, setNotice] = useState('');

  // State Modal Form (Tambah / Edit)
  const [formModalMode, setFormModalMode] = useState(null); // 'add' | 'edit' | null
  const [editingItem, setEditingItem] = useState(null);
  const [formValues, setFormValues] = useState(DEFAULT_FORM);
  const [formError, setFormError] = useState('');

  // State Modal Konfirmasi Hapus
  const [deletingItem, setDeletingItem] = useState(null);

  const isAnyModalOpen = Boolean(formModalMode || deletingItem);

  useEffect(() => {
    if (!isAnyModalOpen) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setFormModalMode(null);
        setEditingItem(null);
        setFormError('');
        setDeletingItem(null);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isAnyModalOpen]);

  // 3 Metrik Ringkasan Dinamis
  const activeProductsCount = catalogItems.length;
  const lowStockCount = catalogItems.filter(
    (item) => Number(item.stock) <= 3
  ).length;
  const totalPackagesCount = catalogItems.reduce(
    (sum, item) => sum + Number(item.stock || 0),
    0
  );

  const summaryCards = [
    {
      id: 'active-products',
      label: 'Produk Aktif',
      value: activeProductsCount,
      note: 'Tampil Ke Konsumen',
      icon: Package,
      iconBg: 'bg-primary-soft text-primary',
    },
    {
      id: 'low-stock',
      label: 'Stok Menipis',
      value: lowStockCount,
      note: 'Perlu Diperbarui',
      icon: Clock,
      iconBg: 'bg-amber-100/80 text-amber-700',
    },
    {
      id: 'total-packages',
      label: 'Total Paket',
      value: totalPackagesCount,
      note: 'Siap Diselamatkan',
      icon: ShoppingBag,
      iconBg: 'bg-primary text-white',
    },
  ];

  const openAddModal = () => {
    setFormError('');
    setEditingItem(null);
    setFormValues(DEFAULT_FORM);
    setFormModalMode('add');
  };

  const openEditModal = (item) => {
    setFormError('');
    setEditingItem(item);
    setFormValues({
      name: item.name || '',
      stock: String(item.stock ?? ''),
      price: String(item.discountPrice ?? ''),
      pickupTime: item.pickupTime || '17.00–20.00',
    });
    setFormModalMode('edit');
  };

  const closeFormModal = () => {
    setFormModalMode(null);
    setEditingItem(null);
    setFormError('');
  };

  const openDeleteModal = (item) => {
    setDeletingItem(item);
  };

  const closeDeleteModal = () => {
    setDeletingItem(null);
  };

  const handleInputChange = (event) => {
    const { name, value } = event.target;
    setFormValues((prev) => ({ ...prev, [name]: value }));
    if (formError) setFormError('');
  };

  const handleFormSubmit = (event) => {
    event.preventDefault();

    const trimmedName = formValues.name.trim();
    const numericStock = Number(formValues.stock);
    const numericPrice = Number(formValues.price);
    const trimmedPickup = formValues.pickupTime.trim() || '17.00–20.00';

    if (!trimmedName) {
      setFormError('Mohon isi nama paket surplus terlebih dahulu.');
      return;
    }
    if (!Number.isFinite(numericStock) || numericStock < 1) {
      setFormError('Stok atau kuantitas minimal 1 paket.');
      return;
    }
    if (!Number.isFinite(numericPrice) || numericPrice < 1000) {
      setFormError('Harga jual minimal Rp1.000.');
      return;
    }

    const nextPartnerStatus = resolvePartnerStatus(numericStock);

    if (formModalMode === 'add') {
      if (outletContext.addPartnerItem) {
        outletContext.addPartnerItem({
          name: trimmedName,
          stock: numericStock,
          price: numericPrice,
          pickupTime: trimmedPickup,
        });
      } else {
        const newItem = {
          id: `sp-custom-${Date.now()}`,
          name: trimmedName,
          storeName: profile.restaurantName,
          partnerId: profile.id,
          category: 'Roti & Pastry',
          originalPrice: Math.round(numericPrice * 1.8),
          discountPrice: numericPrice,
          discountPercent: 45,
          stock: numericStock,
          distanceKm: 0.8,
          distanceLabel: '0,8 km',
          pickupTime: trimmedPickup,
          pickupShort: `Ambil ${trimmedPickup}`,
          pickupWindow: `Sore (${trimmedPickup} WIB)`,
          status: numericStock <= 3 ? 'Hampir Habis' : 'Tersedia',
          partnerStatus: nextPartnerStatus,
          showInPartnerCatalog: true,
          image:
            'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=800&q=80',
        };
        setLocalItems((prev) => [newItem, ...prev]);
      }

      setNotice(
        `Surplus baru "${trimmedName}" (${numericStock} Paket • ${formatRpCompact(
          numericPrice
        )}) berhasil dipublikasikan.`
      );
    } else if (formModalMode === 'edit' && editingItem) {
      const updateList = (prev) =>
        prev.map((item) =>
          item.id === editingItem.id
            ? {
                ...item,
                name: trimmedName,
                stock: numericStock,
                discountPrice: numericPrice,
                originalPrice: Math.max(
                  item.originalPrice || 0,
                  Math.round(numericPrice * 1.8)
                ),
                pickupTime: trimmedPickup,
                pickupShort: `Ambil ${trimmedPickup}`,
                status: numericStock <= 3 ? 'Hampir Habis' : 'Tersedia',
                partnerStatus: nextPartnerStatus,
              }
            : item
        );

      if (outletContext.setPartnerItems) {
        outletContext.setPartnerItems(updateList);
      } else {
        setLocalItems(updateList);
      }

      setNotice(
        `Paket "${trimmedName}" berhasil diperbarui (${numericStock} Paket • ${formatRpCompact(
          numericPrice
        )}).`
      );
    }

    setLastUpdated(getCurrentWibLabel());
    closeFormModal();
  };

  const handleConfirmDelete = () => {
    if (!deletingItem) return;

    const targetName = deletingItem.name;
    const targetId = deletingItem.id;

    const filterList = (prev) => prev.filter((item) => item.id !== targetId);

    if (outletContext.setPartnerItems) {
      outletContext.setPartnerItems(filterList);
    } else {
      setLocalItems(filterList);
    }

    setDeletingItem(null);
    setLastUpdated(getCurrentWibLabel());
    setNotice(`"${targetName}" berhasil dihapus dari daftar surplus.`);
  };

  const previewStockNumber = Number(formValues.stock);
  const hasValidPreviewStock =
    formValues.stock !== '' &&
    Number.isFinite(previewStockNumber) &&
    previewStockNumber >= 1;

  return (
    <div className="space-y-6">
      {/* Header Halaman */}
      <section className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-primary">
            Manajemen Katalog
          </p>
          <h1 className="mt-1 text-2xl sm:text-3xl font-bold text-gray-900 tracking-tight">
            Surplus Makanan
          </h1>
          <p className="mt-1 text-sm text-gray-600">
            Atur paket makanan yang ditampilkan dan pantau ketersediaannya.
          </p>
        </div>

        <div className="shrink-0">
          <Button variant="primary" size="md" onClick={openAddModal}>
            <Plus className="w-4 h-4 stroke-[2.5]" />
            <span>Tambah Surplus</span>
          </Button>
        </div>
      </section>

      {/* Banner Notifikasi Aksi */}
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

      {/* 3 Kartu Ringkasan Dinamis */}
      <section
        aria-label="Ringkasan ketersediaan surplus"
        className="grid grid-cols-1 sm:grid-cols-3 gap-4"
      >
        {summaryCards.map((card) => {
          const IconComponent = card.icon;
          return (
            <article
              key={card.id}
              className="bg-white rounded-xl border border-emerald-900/10 p-4 sm:p-5 shadow-2xs flex items-start gap-3.5 transition-shadow duration-200 hover:shadow-sm"
            >
              <div
                className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 ${card.iconBg}`}
              >
                <IconComponent className="w-5 h-5" />
              </div>
              <div className="min-w-0">
                <p className="text-xs font-medium text-gray-500">{card.label}</p>
                <p className="mt-1 font-heading text-2xl font-bold text-gray-900 leading-tight">
                  {card.value}
                </p>
                <p className="mt-1 text-xs text-gray-500 truncate">
                  {card.note}
                </p>
              </div>
            </article>
          );
        })}
      </section>

      {/* Panel Daftar Surplus */}
      <section
        aria-labelledby="surplus-list-heading"
        className="bg-white rounded-2xl border border-emerald-900/10 p-5 sm:p-6 shadow-2xs space-y-4"
      >
        <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-gray-100">
          <div>
            <h2
              id="surplus-list-heading"
              className="text-lg sm:text-xl font-bold text-gray-900"
            >
              Daftar Surplus
            </h2>
            <p className="text-xs sm:text-sm text-gray-500 mt-0.5">
              Diperbarui {lastUpdated}.
            </p>
          </div>

          <span className="inline-flex items-center px-3 py-1 rounded-full bg-ivory border border-emerald-900/15 text-xs font-semibold text-primary shrink-0">
            {catalogItems.length} Produk
          </span>
        </div>

        {catalogItems.length === 0 ? (
          <div className="py-12 px-4 text-center space-y-3">
            <div className="w-12 h-12 rounded-2xl bg-primary-soft text-primary flex items-center justify-center mx-auto">
              <Package className="w-6 h-6" />
            </div>
            <div className="space-y-1">
              <h3 className="text-base font-bold text-gray-900">
                Belum ada paket surplus aktif
              </h3>
              <p className="text-xs sm:text-sm text-gray-500 max-w-md mx-auto">
                Tambahkan paket makanan berlebih hari ini agar konsumen di sekitar dapat menyelamatkannya sebelum jam tutup toko.
              </p>
            </div>
            <div className="pt-1">
              <Button variant="primary" size="md" onClick={openAddModal}>
                <Plus className="w-4 h-4 stroke-[2.5]" />
                <span>Tambah Surplus</span>
              </Button>
            </div>
          </div>
        ) : (
          <div className="divide-y divide-gray-100">
            {catalogItems.map((item) => {
              const badgeStatus = resolvePartnerStatus(item.stock);
              const pickupSchedule = item.pickupTime || '17.00–20.00';

              return (
                <article
                  key={item.id}
                  className="py-4 first:pt-1 last:pb-1 flex flex-col lg:grid lg:grid-cols-[minmax(0,1fr)_110px_120px_135px_auto] lg:items-center gap-3.5 lg:gap-4"
                >
                  {/* Info Paket & Jam Ambil */}
                  <div className="flex items-center gap-3.5 min-w-0">
                    {item.image ? (
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-13 h-13 rounded-xl object-cover border border-emerald-900/10 shrink-0 bg-ivory"
                      />
                    ) : (
                      <div className="w-13 h-13 rounded-xl bg-primary-soft text-primary flex items-center justify-center shrink-0 border border-emerald-900/10">
                        <Package className="w-5 h-5" />
                      </div>
                    )}
                    <div className="min-w-0">
                      <h3 className="text-sm sm:text-base font-semibold text-gray-900 truncate">
                        {item.name}
                      </h3>
                      <p className="mt-0.5 text-xs text-gray-500 truncate">
                        Terbit Hari ini • Ambil jam {pickupSchedule}
                      </p>
                    </div>
                  </div>

                  {/* Baris Info & Tombol Mobile/Tablet + Kolom Desktop */}
                  <div className="flex flex-wrap items-center justify-between gap-3 pl-16.5 lg:pl-0 lg:contents">
                    <div className="flex items-center gap-6 lg:contents">
                      {/* Stok */}
                      <div>
                        <span className="block text-[11px] font-semibold uppercase tracking-wider text-gray-400">
                          STOK
                        </span>
                        <span className="text-sm font-bold text-gray-900">
                          {item.stock} Paket
                        </span>
                      </div>

                      {/* Harga */}
                      <div>
                        <span className="block lg:hidden text-[11px] font-semibold uppercase tracking-wider text-gray-400">
                          HARGA
                        </span>
                        <span className="font-heading text-sm sm:text-base font-bold text-gray-900">
                          {formatRpCompact(item.discountPrice)}
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center gap-2.5 lg:contents">
                      {/* Badge Status */}
                      <div className="lg:flex lg:justify-start">
                        <StatusBadge status={badgeStatus} />
                      </div>

                      {/* Tombol Aksi Edit & Hapus */}
                      <div className="flex items-center gap-2 shrink-0">
                        <Button
                          variant="secondary"
                          size="sm"
                          onClick={() => openEditModal(item)}
                          aria-label={`Edit ${item.name}`}
                        >
                          <Pencil className="w-3.5 h-3.5" />
                          <span>Edit</span>
                        </Button>
                        <Button
                          variant="danger"
                          size="sm"
                          onClick={() => openDeleteModal(item)}
                          aria-label={`Hapus ${item.name}`}
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                          <span>Hapus</span>
                        </Button>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>

      {/* Modal Tambah / Edit Surplus */}
      {formModalMode && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/45 backdrop-blur-[2px]"
          onClick={closeFormModal}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="modal-surplus-form-title"
            onClick={(event) => event.stopPropagation()}
            className="w-full max-w-lg bg-white rounded-2xl border border-emerald-900/12 shadow-xl p-5 sm:p-6 space-y-5"
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <h2
                  id="modal-surplus-form-title"
                  className="text-lg sm:text-xl font-bold text-gray-900"
                >
                  {formModalMode === 'add'
                    ? 'Tambah Surplus Baru'
                    : 'Edit Paket Surplus'}
                </h2>
                <p className="text-xs sm:text-sm text-gray-500 mt-0.5">
                  {formModalMode === 'add'
                    ? 'Data paket akan langsung masuk ke daftar surplus aktif.'
                    : 'Perbarui detail ketersediaan paket surplus yang tampil ke konsumen.'}
                </p>
              </div>
              <button
                type="button"
                onClick={closeFormModal}
                aria-label="Tutup modal formulir surplus"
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

            <form onSubmit={handleFormSubmit} className="space-y-4">
              <div>
                <label
                  htmlFor="surplus-name"
                  className="block text-xs font-semibold text-gray-700 mb-1.5"
                >
                  Nama Paket
                </label>
                <input
                  id="surplus-name"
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
                    htmlFor="surplus-stock"
                    className="block text-xs font-semibold text-gray-700 mb-1.5"
                  >
                    Stok / Kuantitas (Paket)
                  </label>
                  <input
                    id="surplus-stock"
                    name="stock"
                    type="number"
                    min="1"
                    required
                    value={formValues.stock}
                    onChange={handleInputChange}
                    placeholder="10"
                    className="w-full px-3.5 py-2.5 rounded-lg border border-gray-300 bg-ivory/50 text-sm text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-primary/35 focus:border-primary"
                  />
                </div>

                <div>
                  <label
                    htmlFor="surplus-price"
                    className="block text-xs font-semibold text-gray-700 mb-1.5"
                  >
                    Harga Jual (Rp)
                  </label>
                  <input
                    id="surplus-price"
                    name="price"
                    type="number"
                    min="1000"
                    step="500"
                    required
                    value={formValues.price}
                    onChange={handleInputChange}
                    placeholder="25000"
                    className="w-full px-3.5 py-2.5 rounded-lg border border-gray-300 bg-ivory/50 text-sm text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-primary/35 focus:border-primary"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="surplus-pickup"
                  className="block text-xs font-semibold text-gray-700 mb-1.5"
                >
                  Jam Pengambilan
                </label>
                <input
                  id="surplus-pickup"
                  name="pickupTime"
                  type="text"
                  required
                  value={formValues.pickupTime}
                  onChange={handleInputChange}
                  placeholder="Contoh: 17.00–20.00"
                  className="w-full px-3.5 py-2.5 rounded-lg border border-gray-300 bg-ivory/50 text-sm text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-primary/35 focus:border-primary"
                />
                <div className="mt-2 flex flex-wrap items-center gap-1.5">
                  <span className="text-[11px] text-gray-500 mr-1">
                    Pilih cepat:
                  </span>
                  {PICKUP_PRESETS.map((preset) => {
                    const isSelected = formValues.pickupTime === preset;
                    return (
                      <button
                        key={preset}
                        type="button"
                        onClick={() =>
                          setFormValues((prev) => ({
                            ...prev,
                            pickupTime: preset,
                          }))
                        }
                        className={[
                          'px-2.5 py-1 rounded-md text-xs font-medium border transition-colors cursor-pointer',
                          isSelected
                            ? 'bg-primary text-white border-primary'
                            : 'bg-ivory text-gray-700 border-emerald-900/15 hover:border-primary/50 hover:text-primary',
                        ].join(' ')}
                      >
                        {preset}
                      </button>
                    );
                  })}
                </div>
              </div>

              {hasValidPreviewStock && (
                <div className="flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-xl bg-ivory border border-emerald-900/10 text-xs text-gray-600">
                  <span>Status ketersediaan otomatis:</span>
                  <StatusBadge
                    status={resolvePartnerStatus(previewStockNumber)}
                  />
                </div>
              )}

              <div className="pt-2 flex items-center justify-end gap-2.5">
                <Button
                  type="button"
                  variant="secondary"
                  size="md"
                  onClick={closeFormModal}
                >
                  Batal
                </Button>
                <Button type="submit" variant="primary" size="md">
                  {formModalMode === 'add'
                    ? 'Publikasikan'
                    : 'Simpan Perubahan'}
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Modal Konfirmasi Hapus Paket */}
      {deletingItem && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/45 backdrop-blur-[2px]"
          onClick={closeDeleteModal}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="modal-delete-surplus-title"
            onClick={(event) => event.stopPropagation()}
            className="w-full max-w-md bg-white rounded-2xl border border-emerald-900/12 shadow-xl p-5 sm:p-6 space-y-5"
          >
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-xl bg-red-50 border border-red-100 text-red-600 flex items-center justify-center shrink-0">
                  <AlertTriangle className="w-5 h-5" />
                </div>
                <div>
                  <h2
                    id="modal-delete-surplus-title"
                    className="text-lg font-bold text-gray-900"
                  >
                    Hapus Paket Surplus?
                  </h2>
                  <p className="text-xs sm:text-sm text-gray-500 mt-0.5">
                    Paket yang dihapus tidak akan lagi ditampilkan kepada konsumen di aplikasi.
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={closeDeleteModal}
                aria-label="Tutup modal konfirmasi hapus"
                className="p-1.5 rounded-lg text-gray-400 hover:text-gray-700 hover:bg-gray-100 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex items-center gap-3 p-3.5 rounded-xl bg-ivory border border-emerald-900/10">
              {deletingItem.image ? (
                <img
                  src={deletingItem.image}
                  alt={deletingItem.name}
                  className="w-11 h-11 rounded-lg object-cover border border-emerald-900/10 shrink-0 bg-white"
                />
              ) : (
                <div className="w-11 h-11 rounded-lg bg-primary-soft text-primary flex items-center justify-center shrink-0">
                  <Package className="w-5 h-5" />
                </div>
              )}
              <div className="min-w-0">
                <p className="text-sm font-semibold text-gray-900 truncate">
                  {deletingItem.name}
                </p>
                <p className="text-xs text-gray-600 mt-0.5">
                  {deletingItem.stock} Paket •{' '}
                  {formatRpCompact(deletingItem.discountPrice)} • Ambil jam{' '}
                  {deletingItem.pickupTime || '17.00–20.00'}
                </p>
              </div>
            </div>

            <div className="flex items-center justify-end gap-2.5">
              <Button
                type="button"
                variant="secondary"
                size="md"
                onClick={closeDeleteModal}
              >
                Batal
              </Button>
              <Button
                type="button"
                variant="danger"
                size="md"
                onClick={handleConfirmDelete}
                className="!bg-red-600 !text-white !border-red-600 hover:!bg-red-700 active:!bg-red-800"
              >
                <Trash2 className="w-4 h-4" />
                <span>Ya, Hapus Paket</span>
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
