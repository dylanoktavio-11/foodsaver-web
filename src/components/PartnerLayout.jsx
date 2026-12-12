import { useState } from 'react';
import { Link, NavLink, Outlet, useNavigate } from 'react-router-dom';
import {
  BarChart3,
  HelpCircle,
  LayoutDashboard,
  Leaf,
  LogOut,
  Menu,
  Package,
  ShoppingBag,
  Store,
  X,
} from 'lucide-react';
import {
  partnerOrders as initialPartnerOrders,
  partnerProfile as initialPartnerProfile,
  surplusPackages,
} from '../data/mockData';

const INITIAL_PARTNER_ITEMS = surplusPackages.filter(
  (pkg) => pkg.partnerId === initialPartnerProfile.id
);

function getInitials(name = '') {
  return name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word[0])
    .join('')
    .toUpperCase();
}

export default function PartnerLayout() {
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const [profile, setProfile] = useState(() => {
    if (typeof window !== 'undefined') {
      window.sessionStorage.removeItem('foodSaverPartnerName');
    }
    return { ...initialPartnerProfile };
  });

  const [isStoreOpen, setIsStoreOpen] = useState(initialPartnerProfile.isOpen);
  const [partnerItems, setPartnerItems] = useState(INITIAL_PARTNER_ITEMS);
  const [orders, setOrders] = useState(initialPartnerOrders);
  const [addedStockCount, setAddedStockCount] = useState(0);

  const newOrdersCount = orders.filter((order) => order.status === 'Baru').length;
  const businessInitials = getInitials(profile.restaurantName) || 'DR';

  const navItems = [
    {
      to: '/mitra',
      label: 'Ringkasan',
      icon: LayoutDashboard,
      end: true,
    },
    {
      to: '/mitra/surplus',
      label: 'Surplus Makanan',
      icon: Package,
      badge: partnerItems.length,
    },
    {
      to: '/mitra/pesanan',
      label: 'Pesanan',
      icon: ShoppingBag,
      badge: newOrdersCount > 0 ? newOrdersCount : undefined,
    },
    {
      to: '/mitra/dampak',
      label: 'Laporan Dampak',
      icon: BarChart3,
    },
    {
      to: '/mitra/profil',
      label: 'Profil Restoran',
      icon: Store,
    },
  ];

  const handleAddPartnerItem = ({ name, stock, price, pickupTime = '17.00–20.00' }) => {
    const numericStock = Math.max(1, Number(stock) || 1);
    const numericPrice = Math.max(1000, Number(price) || 1000);
    const partnerStatus = numericStock <= 3 ? 'Hampir Habis' : 'Aktif';

    const newItem = {
      id: `sp-custom-${Date.now()}`,
      name: name.trim(),
      storeName: profile.restaurantName,
      partnerId: profile.id,
      category: 'Roti & Pastry',
      originalPrice: Math.round(numericPrice * 1.8),
      discountPrice: numericPrice,
      discountPercent: 45,
      stock: numericStock,
      distanceKm: 0.8,
      distanceLabel: '0,8 km',
      pickupTime,
      pickupShort: `Ambil ${pickupTime}`,
      pickupWindow: `Sore (${pickupTime} WIB)`,
      status: numericStock <= 3 ? 'Hampir Habis' : 'Tersedia',
      partnerStatus,
      showInPartnerCatalog: true,
      image:
        'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=800&q=80',
    };

    setPartnerItems((prev) => [newItem, ...prev]);
    setAddedStockCount((prev) => prev + numericStock);
    return newItem;
  };

  const handleLogout = () => {
    setSidebarOpen(false);
    navigate('/');
  };

  return (
    <div className="min-h-screen flex bg-ivory text-gray-800">
      {/* Backdrop Sidebar Mobile */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/45 backdrop-blur-[1px] lg:hidden"
          onClick={() => setSidebarOpen(false)}
          aria-hidden="true"
        />
      )}

      {/* Sidebar Kiri (#2E7D32) */}
      <aside
        aria-label="Sidebar Dashboard Mitra"
        className={[
          'fixed inset-y-0 left-0 z-50 w-68 bg-primary text-white flex flex-col justify-between',
          'transition-transform duration-200 ease-out lg:sticky lg:top-0 lg:h-screen lg:translate-x-0 shrink-0 shadow-lg lg:shadow-none',
          sidebarOpen ? 'translate-x-0' : '-translate-x-full',
        ].join(' ')}
      >
        <div className="p-5 flex flex-col gap-6 overflow-y-auto">
          {/* Brand Logo */}
          <div className="flex items-center justify-between gap-2">
            <Link
              to="/mitra"
              onClick={() => setSidebarOpen(false)}
              className="inline-flex items-center gap-2.5 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60 rounded-lg"
            >
              <span className="w-10 h-10 rounded-lg bg-white/15 border border-white/25 text-white flex items-center justify-center shadow-xs transition-transform duration-200 group-hover:scale-105">
                <Leaf className="w-5 h-5 stroke-2" />
              </span>
              <div>
                <span className="font-heading text-xl font-bold tracking-tight text-white block leading-none">
                  Food<span className="text-ivory">Saver</span>
                </span>
                <span className="text-[11px] font-medium tracking-wider uppercase text-white/75 mt-0.5 block">
                  Portal Mitra
                </span>
              </div>
            </Link>

            <button
              type="button"
              onClick={() => setSidebarOpen(false)}
              aria-label="Tutup menu navigasi"
              className="lg:hidden p-1.5 rounded-lg text-white/85 hover:text-white hover:bg-white/10 cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Menu Navigasi Utama */}
          <div className="space-y-1.5">
            <p className="px-3 text-[11px] font-semibold uppercase tracking-wider text-white/65">
              Menu Utama
            </p>
            <nav aria-label="Navigasi mitra" className="space-y-1">
              {navItems.map((item) => {
                const IconComponent = item.icon;
                return (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    end={item.end}
                    onClick={() => setSidebarOpen(false)}
                    className={({ isActive }) =>
                      [
                        'flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-lg text-sm font-medium transition-colors duration-150',
                        'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70',
                        isActive
                          ? 'bg-ivory text-primary font-semibold shadow-xs'
                          : 'text-white/90 hover:bg-white/12 hover:text-white',
                      ].join(' ')
                    }
                  >
                    {({ isActive }) => (
                      <>
                        <span className="inline-flex items-center gap-3 min-w-0">
                          <IconComponent
                            className={`w-4.5 h-4.5 shrink-0 ${
                              isActive ? 'text-primary' : 'text-white/85'
                            }`}
                          />
                          <span className="truncate">{item.label}</span>
                        </span>
                        {item.badge !== undefined && (
                          <span
                            className={[
                              'px-2 py-0.5 text-xs font-semibold rounded-full leading-none shrink-0',
                              isActive
                                ? 'bg-primary/12 text-primary'
                                : 'bg-white/18 text-white',
                            ].join(' ')}
                          >
                            {item.badge}
                          </span>
                        )}
                      </>
                    )}
                  </NavLink>
                );
              })}
            </nav>
          </div>
        </div>

        {/* Bagian Bawah: Kartu Bantuan & Tombol Keluar */}
        <div className="p-5 pt-3 space-y-3 border-t border-white/15">
          <div className="hidden sm:block rounded-xl bg-white/10 border border-white/15 p-3.5 text-xs text-white/90 space-y-1.5">
            <div className="flex items-center gap-2 font-semibold text-white">
              <HelpCircle className="w-4 h-4 text-accent shrink-0" />
              <span>Butuh bantuan?</span>
            </div>
            <p className="text-white/80 leading-relaxed">
              Tim operasional mitra siap membantu pengelolaan surplus tokomu.
            </p>
          </div>

          <button
            type="button"
            onClick={handleLogout}
            className="w-full flex items-center gap-2.5 px-3.5 py-2.5 rounded-lg text-sm font-medium text-white/90 hover:text-white hover:bg-white/12 transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70"
          >
            <LogOut className="w-4.5 h-4.5 shrink-0" />
            <span>Keluar dari akun</span>
          </button>
        </div>
      </aside>

      {/* Area Konten Kanan */}
      <div className="flex-1 min-w-0 flex flex-col">
        {/* Top Bar */}
        <header className="sticky top-0 z-30 h-18 bg-white/95 backdrop-blur-md border-b border-emerald-900/10 px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
          {/* Kiri: Hamburger Mobile + Nama Toko & Status Open */}
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              aria-label="Buka menu navigasi mitra"
              className="lg:hidden p-2 rounded-lg text-gray-700 hover:text-primary hover:bg-primary-soft/60 cursor-pointer"
            >
              <Menu className="w-5 h-5" />
            </button>

            <div className="flex flex-wrap items-center gap-2.5 sm:gap-3 min-w-0">
              <span className="font-heading text-base sm:text-lg font-bold text-gray-900 truncate">
                {profile.restaurantName}
              </span>

              {/* Switch / Indikator Status Open */}
              <button
                type="button"
                role="switch"
                aria-checked={isStoreOpen}
                onClick={() => setIsStoreOpen((prev) => !prev)}
                title="Klik untuk mengubah status operasional toko"
                className={[
                  'inline-flex items-center gap-2 px-3 py-1 rounded-full border text-xs font-semibold transition-colors duration-200 cursor-pointer',
                  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40',
                  isStoreOpen
                    ? 'bg-emerald-50 text-primary border-emerald-200 hover:bg-emerald-100/80'
                    : 'bg-gray-100 text-gray-600 border-gray-200 hover:bg-gray-200/70',
                ].join(' ')}
              >
                <span
                  className={`w-2 h-2 rounded-full ${
                    isStoreOpen ? 'bg-primary animate-pulse' : 'bg-gray-400'
                  }`}
                  aria-hidden="true"
                />
                <span>{isStoreOpen ? 'Open' : 'Tutup'}</span>
                <span className="hidden md:inline text-gray-400 font-normal">•</span>
                <span className="hidden md:inline font-medium">
                  {isStoreOpen ? 'Toko sedang aktif' : 'Toko sedang tutup'}
                </span>
              </button>
            </div>
          </div>

          {/* Kanan: Identitas Mitra */}
          <Link
            to="/mitra/profil"
            className="inline-flex items-center gap-3 px-2.5 py-1.5 rounded-xl hover:bg-ivory transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40 shrink-0"
          >
            <div className="hidden sm:block text-right">
              <p className="text-sm font-semibold text-gray-900 leading-tight">
                {profile.restaurantName}
              </p>
              <p className="text-xs text-gray-500 leading-tight mt-0.5">
                {profile.ownerName} • Mitra Aktif
              </p>
            </div>
            <div className="w-9 h-9 rounded-lg bg-primary text-white font-heading text-xs font-bold flex items-center justify-center shadow-xs">
              {businessInitials}
            </div>
          </Link>
        </header>

        {/* Konten Halaman Aktif */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8">
          <div className="max-w-6xl mx-auto">
            <Outlet
              context={{
                profile,
                setProfile,
                isStoreOpen,
                setIsStoreOpen,
                partnerItems,
                setPartnerItems,
                addPartnerItem: handleAddPartnerItem,
                addedStockCount,
                orders,
                setOrders,
              }}
            />
          </div>
        </main>
      </div>
    </div>
  );
}
