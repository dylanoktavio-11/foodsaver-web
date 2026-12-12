import { useEffect, useState } from 'react';
import { useOutletContext } from 'react-router-dom';
import {
  CheckCircle2,
  ClipboardList,
  Clock,
  CreditCard,
  MessageSquareText,
  PackageCheck,
  ShoppingBag,
  Wallet,
  X,
} from 'lucide-react';
import Button from '../../components/ui/Button';
import StatusBadge from '../../components/ui/StatusBadge';
import { partnerOrders as initialPartnerOrders } from '../../data/mockData';

const FILTER_TABS = ['Semua', 'Baru', 'Disiapkan', 'Selesai'];

function formatRpSpace(amount) {
  return `Rp ${Number(amount || 0).toLocaleString('id-ID')}`;
}

function formatRpCompact(amount) {
  return `Rp${Number(amount || 0).toLocaleString('id-ID')}`;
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

export default function PartnerOrders() {
  const outletContext = useOutletContext() || {};

  const [localOrders, setLocalOrders] = useState(initialPartnerOrders);
  const orders = outletContext.orders || localOrders;

  const [activeFilter, setActiveFilter] = useState('Semua');
  const [notice, setNotice] = useState('');
  const [selectedOrder, setSelectedOrder] = useState(null);

  useEffect(() => {
    if (!selectedOrder) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setSelectedOrder(null);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedOrder]);

  // Perhitungan dinamis 4 kartu metrik & badge tab filter
  const newOrdersCount = orders.filter((order) => order.status === 'Baru').length;
  const preparingOrdersCount = orders.filter(
    (order) => order.status === 'Disiapkan'
  ).length;
  const completedOrdersCount = orders.filter(
    (order) => order.status === 'Selesai'
  ).length;
  const totalOrderValue = orders.reduce(
    (sum, order) => sum + Number(order.totalPrice || 0),
    0
  );

  const tabCounts = {
    Semua: orders.length,
    Baru: newOrdersCount,
    Disiapkan: preparingOrdersCount,
    Selesai: completedOrdersCount,
  };

  const metricCards = [
    {
      id: 'metric-baru',
      label: 'Baru',
      value: newOrdersCount,
      note: 'Pesanan hari ini',
      icon: ShoppingBag,
      iconBg: 'bg-amber-100/80 text-amber-700',
    },
    {
      id: 'metric-disiapkan',
      label: 'Disiapkan',
      value: preparingOrdersCount,
      note: 'Pesanan hari ini',
      icon: PackageCheck,
      iconBg: 'bg-sky-100/80 text-sky-700',
    },
    {
      id: 'metric-selesai',
      label: 'Selesai',
      value: completedOrdersCount,
      note: 'Pesanan hari ini',
      icon: CheckCircle2,
      iconBg: 'bg-primary-soft text-primary',
    },
    {
      id: 'metric-nilai',
      label: 'Nilai Pesanan',
      value: formatRpSpace(totalOrderValue),
      note: 'Total hari ini',
      icon: Wallet,
      iconBg: 'bg-primary text-white',
    },
  ];

  const filteredOrders =
    activeFilter === 'Semua'
      ? orders
      : orders.filter((order) => order.status === activeFilter);

  const updateOrdersState = (updater) => {
    if (outletContext.setOrders) {
      outletContext.setOrders(updater);
    } else {
      setLocalOrders(updater);
    }
  };

  const handleAdvanceOrder = (targetOrder) => {
    const nextStatus =
      targetOrder.status === 'Baru' ? 'Disiapkan' : 'Selesai';

    updateOrdersState((prevOrders) =>
      prevOrders.map((entry) =>
        entry.id === targetOrder.id
          ? {
              ...entry,
              status: nextStatus,
            }
          : entry
      )
    );

    if (nextStatus === 'Disiapkan') {
      setNotice(
        `Pesanan ${targetOrder.orderCode} (${targetOrder.customerName}) mulai disiapkan.`
      );
    } else {
      setNotice(
        `Pesanan ${targetOrder.orderCode} (${targetOrder.customerName}) telah diselesaikan.`
      );
    }
  };

  const handleOpenDetail = (order) => {
    setSelectedOrder(order);
  };

  const handleCloseDetail = () => {
    setSelectedOrder(null);
  };

  return (
    <div className="space-y-6">
      {/* Header Halaman */}
      <section className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-primary">
            Operasional hari ini
          </p>
          <h1 className="mt-1 text-2xl sm:text-3xl font-bold text-gray-900 tracking-tight">
            Pesanan
          </h1>
          <p className="mt-1 text-sm text-gray-600">
            Proses pesanan masuk dan pastikan semuanya siap tepat waktu.
          </p>
        </div>

        <div className="shrink-0">
          <span className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white border border-emerald-900/12 text-xs sm:text-sm font-semibold text-gray-700 shadow-2xs">
            <Clock className="w-4 h-4 text-primary shrink-0" />
            <span>Hari ini, 24 Mei</span>
          </span>
        </div>
      </section>

      {/* Banner Notifikasi Perubahan Status */}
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

      {/* 4 Kartu Metrik Dinamis */}
      <section
        aria-label="Ringkasan metrik pesanan hari ini"
        className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4"
      >
        {metricCards.map((card) => {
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
                <p className="mt-1 font-heading text-xl sm:text-2xl font-bold text-gray-900 leading-tight">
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

      {/* Panel Daftar Pesanan + Tab Filter Status */}
      <section
        aria-label="Daftar pesanan mitra"
        className="bg-white rounded-2xl border border-emerald-900/10 p-5 sm:p-6 shadow-2xs space-y-4"
      >
        {/* Tab Filter Status */}
        <div
          role="tablist"
          aria-label="Filter status pesanan"
          className="flex items-center gap-1 sm:gap-2 overflow-x-auto border-b border-gray-200 -mx-1 px-1"
        >
          {FILTER_TABS.map((tab) => {
            const isActive = activeFilter === tab;
            return (
              <button
                key={tab}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveFilter(tab)}
                className={[
                  'inline-flex items-center gap-2 px-3.5 py-2.5 -mb-px border-b-2 text-xs sm:text-sm font-semibold whitespace-nowrap transition-colors duration-150 cursor-pointer',
                  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40 rounded-t-lg',
                  isActive
                    ? 'border-primary text-primary bg-ivory/70'
                    : 'border-transparent text-gray-500 hover:text-gray-800 hover:border-gray-300',
                ].join(' ')}
              >
                <span>{tab}</span>
                <span
                  className={[
                    'px-2 py-0.5 rounded-full text-[11px] font-bold leading-none',
                    isActive
                      ? 'bg-primary text-white'
                      : 'bg-gray-100 text-gray-600',
                  ].join(' ')}
                >
                  {tabCounts[tab]}
                </span>
              </button>
            );
          })}
        </div>

        {/* Isi Daftar Pesanan */}
        {filteredOrders.length === 0 ? (
          <div className="py-12 px-4 text-center space-y-3">
            <div className="w-12 h-12 rounded-2xl bg-primary-soft text-primary flex items-center justify-center mx-auto">
              <ClipboardList className="w-6 h-6" />
            </div>
            <div className="space-y-1">
              <h2 className="text-base font-bold text-gray-900">
                Tidak ada pesanan berstatus &ldquo;{activeFilter}&rdquo;
              </h2>
              <p className="text-xs sm:text-sm text-gray-500 max-w-md mx-auto">
                Semua pesanan pada kategori ini telah diproses. Pilih tab lain untuk memeriksa pesanan lainnya.
              </p>
            </div>
            {activeFilter !== 'Semua' && (
              <div className="pt-1">
                <Button
                  variant="secondary"
                  size="sm"
                  onClick={() => setActiveFilter('Semua')}
                >
                  Lihat Semua Pesanan
                </Button>
              </div>
            )}
          </div>
        ) : (
          <div className="divide-y divide-gray-100">
            {filteredOrders.map((order) => {
              const customerInitials = getInitials(order.customerName) || 'FS';
              const hasCustomerNote =
                Boolean(order.customerNote) && order.customerNote !== '-';

              return (
                <article
                  key={order.id}
                  className="py-4 first:pt-2 last:pb-1 flex flex-col lg:grid lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1.35fr)_115px_120px_124px] lg:items-center gap-3.5 lg:gap-4"
                >
                  {/* Kolom 1: Avatar Inisial, Nama Pembeli, Kode & Waktu */}
                  <div className="flex items-center gap-3.5 min-w-0">
                    <div
                      aria-hidden="true"
                      className="w-11 h-11 rounded-xl bg-ivory border border-emerald-900/12 text-primary font-heading text-xs sm:text-sm font-bold flex items-center justify-center shrink-0"
                    >
                      {customerInitials}
                    </div>
                    <div className="min-w-0">
                      <h3 className="text-sm sm:text-base font-semibold text-gray-900 truncate">
                        {order.customerName}
                      </h3>
                      <p className="mt-0.5 text-xs text-gray-500 flex items-center gap-2 truncate">
                        <span className="font-medium text-gray-600">
                          {order.orderCode}
                        </span>
                        <span aria-hidden="true" className="text-gray-300">
                          •
                        </span>
                        <span>{order.orderTime}</span>
                      </p>
                    </div>
                  </div>

                  {/* Kolom 2: Detail Item & Batas Ambil */}
                  <div className="pl-14.5 lg:pl-0 min-w-0">
                    <p className="text-sm font-semibold text-gray-900 truncate">
                      {order.itemsSummary}
                    </p>
                    <div className="mt-0.5 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-gray-500">
                      <span>{order.pickupDeadline}</span>
                      {hasCustomerNote && (
                        <span className="inline-flex items-center gap-1 text-[11px] font-medium text-amber-700 bg-amber-50 border border-amber-200/70 px-2 py-0.5 rounded-md">
                          <MessageSquareText className="w-3 h-3 shrink-0" />
                          <span>Ada catatan</span>
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Kolom 3, 4, 5: Total Harga, Badge Status, Tombol Aksi */}
                  <div className="flex flex-wrap items-center justify-between gap-3 pl-14.5 lg:pl-0 lg:contents">
                    {/* Total Harga */}
                    <div>
                      <span className="block lg:hidden text-[11px] font-semibold uppercase tracking-wider text-gray-400">
                        TOTAL
                      </span>
                      <span className="font-heading text-sm sm:text-base font-bold text-gray-900">
                        {formatRpCompact(order.totalPrice)}
                      </span>
                    </div>

                    {/* Badge Status & Tombol Aksi */}
                    <div className="flex items-center gap-2.5 lg:contents">
                      <div className="lg:flex lg:justify-start">
                        <StatusBadge status={order.status} />
                      </div>

                      <div className="shrink-0 lg:flex lg:justify-end">
                        {order.status === 'Baru' && (
                          <Button
                            variant="primary"
                            size="sm"
                            onClick={() => handleAdvanceOrder(order)}
                            aria-label={`Siapkan pesanan ${order.orderCode} milik ${order.customerName}`}
                            className="min-w-[104px]"
                          >
                            Siapkan
                          </Button>
                        )}

                        {order.status === 'Disiapkan' && (
                          <Button
                            variant="primary"
                            size="sm"
                            onClick={() => handleAdvanceOrder(order)}
                            aria-label={`Selesaikan pesanan ${order.orderCode} milik ${order.customerName}`}
                            className="min-w-[104px]"
                          >
                            Selesaikan
                          </Button>
                        )}

                        {order.status === 'Selesai' && (
                          <Button
                            variant="secondary"
                            size="sm"
                            onClick={() => handleOpenDetail(order)}
                            aria-label={`Lihat detail pesanan ${order.orderCode} milik ${order.customerName}`}
                            className="min-w-[104px]"
                          >
                            Detail
                          </Button>
                        )}
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>

      {/* Modal Detail Pesanan */}
      {selectedOrder && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/45 backdrop-blur-[2px]"
          onClick={handleCloseDetail}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="modal-order-detail-title"
            onClick={(event) => event.stopPropagation()}
            className="w-full max-w-lg bg-white rounded-2xl border border-emerald-900/12 shadow-xl p-5 sm:p-6 space-y-5"
          >
            {/* Header Modal */}
            <div className="flex items-start justify-between gap-3 pb-3 border-b border-gray-100">
              <div>
                <div className="flex flex-wrap items-center gap-2.5">
                  <h2
                    id="modal-order-detail-title"
                    className="text-lg sm:text-xl font-bold text-gray-900"
                  >
                    Detail Pesanan {selectedOrder.orderCode}
                  </h2>
                  <StatusBadge status={selectedOrder.status} />
                </div>
                <p className="text-xs sm:text-sm text-gray-500 mt-1">
                  Dipesan pukul {selectedOrder.orderTime} •{' '}
                  {selectedOrder.pickupDeadline}
                </p>
              </div>

              <button
                type="button"
                onClick={handleCloseDetail}
                aria-label="Tutup detail pesanan"
                className="p-1.5 rounded-lg text-gray-400 hover:text-gray-700 hover:bg-gray-100 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Info Pembeli & Pembayaran */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 p-3.5 rounded-xl bg-ivory border border-emerald-900/10">
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-10 h-10 rounded-xl bg-primary text-white font-heading text-xs font-bold flex items-center justify-center shrink-0">
                  {getInitials(selectedOrder.customerName) || 'FS'}
                </div>
                <div className="min-w-0">
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-gray-400">
                    Pembeli
                  </p>
                  <p className="text-sm font-semibold text-gray-900 truncate">
                    {selectedOrder.customerName}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2.5 sm:justify-end">
                <div className="w-9 h-9 rounded-lg bg-white border border-emerald-900/10 text-primary flex items-center justify-center shrink-0">
                  <CreditCard className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-gray-400">
                    Pembayaran
                  </p>
                  <p className="text-sm font-semibold text-gray-900">
                    {selectedOrder.paymentMethod || 'QRIS'} (Lunas)
                  </p>
                </div>
              </div>
            </div>

            {/* Rincian Item Pesanan */}
            <div className="space-y-2.5">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-gray-500">
                Rincian Paket Surplus
              </h3>
              <div className="rounded-xl border border-gray-200/80 divide-y divide-gray-100">
                {(selectedOrder.items && selectedOrder.items.length > 0
                  ? selectedOrder.items
                  : [
                      {
                        packageId: selectedOrder.id,
                        name: selectedOrder.itemsSummary,
                        qty: 1,
                        price: selectedOrder.totalPrice,
                      },
                    ]
                ).map((item, idx) => (
                  <div
                    key={`${item.packageId || idx}-${idx}`}
                    className="px-3.5 py-2.5 flex items-center justify-between gap-3 text-sm"
                  >
                    <div className="min-w-0">
                      <p className="font-semibold text-gray-900 truncate">
                        {item.qty}x {item.name}
                      </p>
                      <p className="text-xs text-gray-500">
                        Harga paket: {formatRpCompact(item.price)}
                      </p>
                    </div>
                    <span className="font-heading font-bold text-gray-900 shrink-0">
                      {formatRpCompact(Number(item.qty || 1) * Number(item.price || 0))}
                    </span>
                  </div>
                ))}

                <div className="px-3.5 py-3 bg-ivory/60 flex items-center justify-between gap-3 rounded-b-xl">
                  <span className="text-xs sm:text-sm font-semibold text-gray-700">
                    Total Nilai Pesanan
                  </span>
                  <span className="font-heading text-base sm:text-lg font-bold text-primary">
                    {formatRpSpace(selectedOrder.totalPrice)}
                  </span>
                </div>
              </div>
            </div>

            {/* Catatan Pembeli */}
            <div className="px-3.5 py-3 rounded-xl bg-gray-50 border border-gray-200/70 space-y-1">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-gray-500">
                Catatan Pembeli
              </p>
              <p className="text-xs sm:text-sm text-gray-700">
                {selectedOrder.customerNote && selectedOrder.customerNote !== '-'
                  ? selectedOrder.customerNote
                  : 'Tidak ada catatan khusus dari pembeli.'}
              </p>
            </div>

            {/* Tombol Tutup */}
            <div className="flex items-center justify-end">
              <Button
                type="button"
                variant="primary"
                size="md"
                onClick={handleCloseDetail}
              >
                Tutup Detail
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
