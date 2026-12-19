import { useState } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { Leaf, LogOut, Menu, User, X } from 'lucide-react';
import Button from './ui/Button';
import { clearAuthUser, useAuthUser } from '../utils/auth';

const NAV_ITEMS = [
  { to: '/', label: 'Beranda', end: true },
  { to: '/surplus', label: 'Surplus Makanan', end: false },
  { to: '/resep', label: 'Katalog Resep', end: false },
  { to: '/untuk-toko', label: 'Untuk Toko', end: false },
];

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const authUser = useAuthUser();

  const buildAuthPath = (basePath) => {
    const currentPath = `${location.pathname}${location.search}`;
    if (location.pathname === '/surplus') {
      return `${basePath}?redirect=${encodeURIComponent(currentPath)}`;
    }
    return basePath;
  };

  const handleNavigate = (path) => {
    setMobileMenuOpen(false);
    navigate(path);
  };

  const handleLogout = () => {
    clearAuthUser();
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-ivory/95 backdrop-blur-md border-b border-emerald-900/10">
      <div className="container-fit">
        <div className="flex items-center justify-between h-18 gap-4">
          {/* Logo FoodSaver (Kiri) */}
          <Link
            to="/"
            onClick={() => setMobileMenuOpen(false)}
            aria-label="FoodSaver, kembali ke beranda"
            className="inline-flex items-center gap-2.5 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40 rounded-lg"
          >
            <span className="w-10 h-10 rounded-lg bg-primary text-white flex items-center justify-center shadow-xs transition-transform duration-200 group-hover:scale-105">
              <Leaf className="w-5 h-5 stroke-2" />
            </span>
            <span className="font-heading text-xl font-bold tracking-tight text-gray-900">
              Food<span className="text-primary">Saver</span>
            </span>
          </Link>

          {/* Menu Utama (Tengah - Desktop) */}
          <nav
            aria-label="Navigasi utama"
            className="hidden md:flex items-center gap-1 lg:gap-2"
          >
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={({ isActive }) =>
                  [
                    'relative px-3.5 py-2 text-sm font-medium rounded-lg transition-colors duration-200',
                    'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40',
                    isActive
                      ? 'text-primary font-semibold after:content-[""] after:absolute after:left-3.5 after:right-3.5 after:bottom-1 after:h-0.5 after:bg-primary after:rounded-full'
                      : 'text-gray-700 hover:text-primary hover:bg-primary-soft/60',
                  ].join(' ')
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          {/* Aksi Autentikasi (Kanan - Desktop) */}
          <div className="hidden md:flex items-center gap-3">
            {authUser ? (
              <>
                <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-primary-soft border border-primary/20 text-xs sm:text-sm font-medium text-primary">
                  <User className="w-4 h-4 shrink-0" />
                  <span className="max-w-36 truncate">{authUser.name}</span>
                </span>
                <Button
                  variant="secondary"
                  size="md"
                  onClick={handleLogout}
                >
                  <LogOut className="w-4 h-4" />
                  Keluar
                </Button>
              </>
            ) : (
              <>
                <Button
                  variant="secondary"
                  size="md"
                  onClick={() => handleNavigate(buildAuthPath('/login'))}
                >
                  Masuk
                </Button>
                <Button
                  variant="primary"
                  size="md"
                  onClick={() => handleNavigate(buildAuthPath('/register'))}
                >
                  Daftar
                </Button>
              </>
            )}
          </div>

          {/* Tombol Menu (Mobile) */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg border border-emerald-900/15 bg-white text-gray-700 hover:text-primary hover:border-primary transition-colors cursor-pointer"
          >
            {mobileMenuOpen ? (
              <X className="w-5 h-5" />
            ) : (
              <Menu className="w-5 h-5" />
            )}
          </button>
        </div>
      </div>

      {/* Panel Menu Mobile */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-ivory border-t border-emerald-900/10 px-4 pt-3 pb-5 shadow-md">
          <nav aria-label="Navigasi seluler" className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                onClick={() => setMobileMenuOpen(false)}
                className={({ isActive }) =>
                  [
                    'px-3.5 py-2.5 rounded-lg text-sm font-medium transition-colors',
                    isActive
                      ? 'bg-primary-soft text-primary font-semibold'
                      : 'text-gray-700 hover:bg-primary-soft/60 hover:text-primary',
                  ].join(' ')
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>
          <div className="mt-4 pt-4 border-t border-emerald-900/10">
            {authUser ? (
              <div className="flex items-center justify-between gap-3">
                <span className="inline-flex items-center gap-2 px-3 py-2 rounded-lg bg-primary-soft border border-primary/20 text-xs font-medium text-primary min-w-0">
                  <User className="w-4 h-4 shrink-0" />
                  <span className="truncate">{authUser.name}</span>
                </span>
                <Button
                  variant="secondary"
                  size="md"
                  onClick={handleLogout}
                >
                  <LogOut className="w-4 h-4" />
                  Keluar
                </Button>
              </div>
            ) : (
              <div className="grid grid-cols-2 gap-3">
                <Button
                  variant="secondary"
                  fullWidth
                  onClick={() => handleNavigate(buildAuthPath('/login'))}
                >
                  Masuk
                </Button>
                <Button
                  variant="primary"
                  fullWidth
                  onClick={() => handleNavigate(buildAuthPath('/register'))}
                >
                  Daftar
                </Button>
              </div>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
