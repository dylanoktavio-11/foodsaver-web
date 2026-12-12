import { Link } from 'react-router-dom';
import { Building2, Leaf } from 'lucide-react';

const EXPLORE_LINKS = [
  { to: '/', label: 'Beranda' },
  { to: '/surplus', label: 'Surplus Makanan' },
  { to: '/resep', label: 'Katalog Resep' },
  { to: '/untuk-toko', label: 'Untuk Toko' },
];

const ABOUT_LINKS = [
  { to: '/untuk-toko', label: 'Tentang Gerakan Kami' },
  { to: '/register?role=mitra', label: 'Jadi Mitra Usaha' },
  { to: '/login', label: 'Masuk Akun' },
  { to: '/mitra', label: 'Portal Mitra Kuliner' },
];

export default function Footer() {
  return (
    <footer className="bg-primary text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-10 border-b border-white/20">
          {/* Identitas FoodSaver */}
          <div className="lg:col-span-5 space-y-4">
            <Link
              to="/"
              className="inline-flex items-center gap-2.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60 rounded-lg"
            >
              <span className="w-10 h-10 rounded-lg bg-white text-primary flex items-center justify-center shadow-xs">
                <Leaf className="w-5 h-5 stroke-[2]" />
              </span>
              <span className="font-heading text-xl font-bold tracking-tight text-white">
                FoodSaver
              </span>
            </Link>
            <p className="text-sm text-white/90 leading-relaxed max-w-sm">
              Menghubungkan makanan baik dengan orang yang tepat, demi mengurangi
              pemborosan pangan dan menjaga bumi tetap sehat.
            </p>
          </div>

          {/* Kolom Tautan Jelajahi */}
          <div className="lg:col-span-2 space-y-3">
            <h3 className="font-heading text-sm font-semibold uppercase tracking-wider text-white">
              Jelajahi
            </h3>
            <ul className="space-y-2.5 text-sm">
              {EXPLORE_LINKS.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="text-white/90 hover:text-white hover:underline underline-offset-4 transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Kolom About Us */}
          <div className="lg:col-span-2 space-y-3">
            <h3 className="font-heading text-sm font-semibold uppercase tracking-wider text-white">
              About Us
            </h3>
            <ul className="space-y-2.5 text-sm">
              {ABOUT_LINKS.map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.to}
                    className="text-white/90 hover:text-white hover:underline underline-offset-4 transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Catatan Gerakan Indonesia */}
          <div className="lg:col-span-3">
            <div className="rounded-xl bg-white/10 border border-white/20 p-4 flex items-start gap-3">
              <span className="w-9 h-9 rounded-lg bg-white/15 text-white flex items-center justify-center shrink-0">
                <Building2 className="w-5 h-5" />
              </span>
              <div className="space-y-1">
                <p className="font-heading text-sm font-semibold text-white">
                  Dibuat untuk Indonesia
                </p>
                <p className="text-xs text-white/90 leading-relaxed">
                  Gerakan kecil dari meja makan dan dapur lokal untuk dampak
                  lingkungan yang nyata.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Baris Hak Cipta */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-white/90">
          <p>© 2025 FoodSaver. Semua hak dilindungi.</p>
          <p>Kebijakan Privasi · Syarat Penggunaan</p>
        </div>
      </div>
    </footer>
  );
}
