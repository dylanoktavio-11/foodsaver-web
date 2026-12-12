import { useNavigate, useLocation } from 'react-router-dom';
import { Leaf, Store } from 'lucide-react';
import Button from './Button';
import StatusBadge from './StatusBadge';
import {
  partnerProfile,
  surplusPackages,
  recipes,
  partnerOrders,
  impactReportData,
} from '../../data/mockData';

const CONSUMER_ROUTES = [
  { path: '/', label: 'Beranda' },
  { path: '/surplus', label: 'Surplus Makanan' },
  { path: '/resep', label: 'Katalog Resep' },
  { path: '/untuk-toko', label: 'Untuk Toko' },
  { path: '/login', label: 'Masuk' },
  { path: '/register', label: 'Daftar' },
];

const PARTNER_ROUTES = [
  { path: '/mitra', label: 'Ringkasan' },
  { path: '/mitra/surplus', label: 'Surplus Mitra' },
  { path: '/mitra/pesanan', label: 'Pesanan' },
  { path: '/mitra/dampak', label: 'Laporan Dampak' },
  { path: '/mitra/profil', label: 'Profil Restoran' },
];

const ALL_STATUSES = [
  'Aktif',
  'Tersedia',
  'Hampir Habis',
  'Baru',
  'Disiapkan',
  'Selesai',
];

export default function PagePlaceholder({
  title,
  subtitle,
  section = 'consumer',
}) {
  const navigate = useNavigate();
  const location = useLocation();
  const isPartner = section === 'partner';

  return (
    <div className="min-h-screen bg-ivory text-gray-800 flex flex-col justify-between p-6 md:p-10">
      <div className="max-w-4xl w-full mx-auto space-y-6">
        <header className="flex flex-wrap items-center justify-between gap-4 bg-white border border-emerald-900/10 rounded-xl p-5 shadow-xs">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-primary text-white flex items-center justify-center">
              {isPartner ? <Store className="w-5 h-5" /> : <Leaf className="w-5 h-5" />}
            </div>
            <div>
              <p className="text-xs font-medium uppercase tracking-wider text-primary">
                {isPartner
                  ? `Dashboard Mitra • ${partnerProfile.restaurantName}`
                  : 'FoodSaver • Ekosistem Konsumen'}
              </p>
              <h1 className="text-xl md:text-2xl font-bold text-gray-900">
                {title}
              </h1>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <StatusBadge status={isPartner ? 'Aktif' : 'Tersedia'} />
          </div>
        </header>

        <main className="bg-white border border-emerald-900/10 rounded-xl p-6 shadow-xs space-y-6">
          <div>
            <h2 className="text-lg font-semibold text-gray-900">
              Halaman Placeholder Sementara (Tahap 0)
            </h2>
            <p className="mt-1 text-sm text-gray-600 leading-relaxed">
              {subtitle}
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-center">
            <div className="p-3 rounded-lg bg-ivory border border-emerald-900/10">
              <p className="text-xl font-bold text-primary font-heading">
                {surplusPackages.length}
              </p>
              <p className="text-xs text-gray-600 mt-0.5">Paket Surplus</p>
            </div>
            <div className="p-3 rounded-lg bg-ivory border border-emerald-900/10">
              <p className="text-xl font-bold text-primary font-heading">
                {recipes.length}
              </p>
              <p className="text-xs text-gray-600 mt-0.5">Resep Anti-Limbah</p>
            </div>
            <div className="p-3 rounded-lg bg-ivory border border-emerald-900/10">
              <p className="text-xl font-bold text-primary font-heading">
                {partnerOrders.length}
              </p>
              <p className="text-xs text-gray-600 mt-0.5">Pesanan Mitra</p>
            </div>
            <div className="p-3 rounded-lg bg-ivory border border-emerald-900/10">
              <p className="text-xl font-bold text-primary font-heading">
                {impactReportData.monthlyTrend.length} Bln
              </p>
              <p className="text-xs text-gray-600 mt-0.5">Data Dampak (Des–Mei)</p>
            </div>
          </div>

          <div className="space-y-2">
            <p className="text-xs font-semibold uppercase tracking-wider text-gray-500">
              Pratinjau StatusBadge & Button
            </p>
            <div className="flex flex-wrap items-center gap-2">
              {ALL_STATUSES.map((status) => (
                <StatusBadge key={status} status={status} />
              ))}
            </div>
            <div className="pt-2 flex flex-wrap items-center gap-3">
              <Button
                variant="primary"
                onClick={() => navigate(isPartner ? '/' : '/mitra')}
              >
                {isPartner ? 'Ke Beranda Konsumen' : 'Buka Dashboard Mitra'}
              </Button>
              <Button
                variant="secondary"
                onClick={() => navigate(isPartner ? '/mitra/pesanan' : '/surplus')}
              >
                {isPartner ? 'Lihat Pesanan Mitra' : 'Jelajahi Surplus'}
              </Button>
            </div>
          </div>

          <div className="pt-4 border-t border-gray-100 grid md:grid-cols-2 gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-gray-500 mb-2">
                Rute Sisi Konsumen
              </p>
              <div className="flex flex-wrap gap-1.5">
                {CONSUMER_ROUTES.map((route) => (
                  <Button
                    key={route.path}
                    size="sm"
                    variant={location.pathname === route.path ? 'primary' : 'secondary'}
                    onClick={() => navigate(route.path)}
                  >
                    {route.label}
                  </Button>
                ))}
              </div>
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-gray-500 mb-2">
                Rute Sisi Mitra ({partnerProfile.restaurantName})
              </p>
              <div className="flex flex-wrap gap-1.5">
                {PARTNER_ROUTES.map((route) => (
                  <Button
                    key={route.path}
                    size="sm"
                    variant={location.pathname === route.path ? 'primary' : 'secondary'}
                    onClick={() => navigate(route.path)}
                  >
                    {route.label}
                  </Button>
                ))}
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
