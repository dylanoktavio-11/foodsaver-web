import { useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  Building2,
  CheckCircle2,
  Eye,
  EyeOff,
  Leaf,
  Lock,
  Mail,
  ShoppingBag,
  Store,
  Users,
} from 'lucide-react';
import Button from '../../components/ui/Button';
import { partnerProfile, platformImpactStats } from '../../data/mockData';
import { getSafeRedirect, setAuthUser } from '../../utils/auth';

const ROLE_OPTIONS = [
  {
    id: 'konsumen',
    label: 'Konsumen',
    description: 'Cari & selamatkan makanan',
    Icon: Users,
    ContextIcon: ShoppingBag,
    contextTitle: 'Masuk sebagai Konsumen',
    contextDesc:
      'Akses pesanan paket surplus, kode pengambilan, dan katalog resep hemat.',
    emailPlaceholder: 'nama@email.com',
  },
  {
    id: 'mitra',
    label: 'Mitra',
    description: 'Kelola surplus makanan',
    Icon: Store,
    ContextIcon: Building2,
    contextTitle: 'Masuk sebagai Mitra',
    contextDesc:
      'Akses dashboard restoran, kelola pesanan masuk, dan pantau laporan dampak.',
    emailPlaceholder: partnerProfile.email || 'mitra@restoran.id',
  },
];

export default function Login() {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const role = searchParams.get('role') === 'mitra' ? 'mitra' : 'konsumen';
  const redirectPath = getSafeRedirect(searchParams.get('redirect'));

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [resetNotice, setResetNotice] = useState('');

  const activeRole =
    ROLE_OPTIONS.find((option) => option.id === role) || ROLE_OPTIONS[0];
  const ActiveContextIcon = activeRole.ContextIcon;

  const portionsStat = platformImpactStats[0];
  const partnersStat = platformImpactStats[1];

  const handleRoleChange = (nextRole) => {
    const nextParams = {};
    if (nextRole === 'mitra') {
      nextParams.role = 'mitra';
    }
    if (redirectPath) {
      nextParams.redirect = redirectPath;
    }
    setSearchParams(nextParams, { replace: true });
    setResetNotice('');
  };

  const handleForgotPassword = () => {
    setResetNotice(
      `Tautan pemulihan password untuk akun ${
        role === 'mitra' ? 'Mitra' : 'Konsumen'
      } akan dikirimkan ke email terdaftar.`
    );
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    setResetNotice('');

    const cleanEmail = email.trim();
    const rawName = cleanEmail.split('@')[0] || 'Pengguna';
    const formattedName =
      rawName.charAt(0).toUpperCase() + rawName.slice(1).replace(/[._-]+/g, ' ');

    setAuthUser(
      {
        name: role === 'mitra' ? partnerProfile.restaurantName : formattedName,
        email: cleanEmail,
        role,
      },
      rememberMe
    );

    if (role === 'mitra') {
      navigate('/mitra');
    } else {
      navigate(redirectPath || '/');
    }
  };

  const registerLinkParams = new URLSearchParams();
  if (role === 'mitra') registerLinkParams.set('role', 'mitra');
  if (redirectPath) registerLinkParams.set('redirect', redirectPath);
  const registerUrl = registerLinkParams.toString()
    ? `/register?${registerLinkParams.toString()}`
    : '/register';

  return (
    <div className="min-h-dvh grid grid-cols-1 lg:grid-cols-[minmax(380px,0.88fr)_1.12fr] bg-ivory">
      {/* Panel Kiri — Identitas & Pesan Dampak (#2E7D32) */}
      <section className="relative overflow-hidden bg-primary text-white px-6 py-8 sm:px-10 lg:px-12 xl:px-16 lg:py-11 flex flex-col justify-between gap-8">
        {/* Aksen Lingkaran Dekoratif Halus */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-36 top-16 w-96 h-96 rounded-full border border-white/15 shadow-[0_0_0_64px_rgba(255,255,255,0.04),0_0_0_128px_rgba(255,255,255,0.025)]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-24 -bottom-24 w-72 h-72 rounded-full bg-primary-dark/40 blur-2xl"
        />

        {/* Brand FoodSaver */}
        <div className="relative z-10 flex items-center justify-between">
          <Link
            to="/"
            aria-label="FoodSaver, kembali ke beranda"
            className="inline-flex items-center gap-2.5 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60 rounded-lg"
          >
            <span className="w-10 h-10 rounded-lg bg-white text-primary flex items-center justify-center shadow-xs transition-transform duration-200 group-hover:scale-105">
              <Leaf className="w-5 h-5 stroke-[2.2]" />
            </span>
            <span className="font-heading text-xl font-bold tracking-tight text-white">
              FoodSaver
            </span>
          </Link>

          <Link
            to="/"
            className="lg:hidden inline-flex items-center gap-1.5 text-xs font-medium text-white/90 hover:text-white transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Kembali ke beranda
          </Link>
        </div>

        {/* Konten Utama Panel Kiri */}
        <div className="relative z-10 max-w-lg my-auto py-2 lg:py-6 space-y-5">
          <p className="text-xs sm:text-sm font-semibold uppercase tracking-[0.14em] text-emerald-100">
            Bersama Kurangi Limbah Makanan
          </p>

          <h1 className="font-heading text-3xl sm:text-4xl xl:text-[2.75rem] font-bold leading-[1.18] tracking-tight text-white">
            Satu Akun Untuk Memberi Dampak Lebih Besar
          </h1>

          <p className="text-sm sm:text-base text-white/90 leading-relaxed">
            Selamatkan makanan berkualitas dengan lebih hemat sebagai konsumen,
            atau kelola surplus harian usahamu secara mudah sebagai mitra
            kuliner.
          </p>

          {/* Ringkasan Bukti Dampak Komunitas */}
          <div className="pt-3 flex flex-wrap items-center gap-8 sm:gap-11">
            {portionsStat && (
              <div>
                <p className="font-heading text-2xl sm:text-3xl font-bold text-white">
                  {portionsStat.value}
                </p>
                <p className="text-xs text-emerald-100 mt-0.5">
                  Porsi terselamatkan
                </p>
              </div>
            )}
            {partnersStat && (
              <div>
                <p className="font-heading text-2xl sm:text-3xl font-bold text-white">
                  {partnersStat.value}
                </p>
                <p className="text-xs text-emerald-100 mt-0.5">
                  Mitra kuliner aktif
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Kutipan Penutup */}
        <blockquote className="relative z-10 hidden sm:block max-w-md pl-4 border-l-2 border-emerald-200/70 text-xs sm:text-sm text-emerald-50/90 leading-relaxed">
          “Setiap makanan yang terselamatkan adalah langkah kecil yang berarti
          untuk bumi yang lebih baik.”
        </blockquote>
      </section>

      {/* Panel Kanan — Formulir Masuk (#FFFFF0) */}
      <section className="relative bg-ivory px-6 py-8 sm:px-10 lg:px-14 xl:px-20 lg:py-10 flex flex-col justify-between">
        {/* Tautan Kembali ke Beranda (Desktop) */}
        <div className="hidden lg:flex items-center justify-start">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-sm font-medium text-gray-600 hover:text-primary transition-colors rounded-lg py-1 px-1.5 -ml-1.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40"
          >
            <ArrowLeft className="w-4 h-4" />
            Kembali ke beranda
          </Link>
        </div>

        {/* Kartu / Area Formulir */}
        <div className="w-full max-w-120 mx-auto my-auto py-4 lg:py-6">
          <div className="space-y-1.5">
            <h2 className="font-heading text-2xl sm:text-3xl font-bold text-gray-900 tracking-tight">
              Selamat Datang Kembali
            </h2>
            <p className="text-sm text-gray-600">
              Pilih peran akunmu untuk melanjutkan ke FoodSaver.
            </p>
          </div>

          {/* Banner Redirect Pembelian Surplus */}
          {redirectPath && (
            <div
              role="status"
              className="mt-4 px-3.5 py-3 rounded-xl bg-accent-soft/85 border border-amber-300/70 flex items-start gap-2.5 text-xs text-amber-950"
            >
              <ShoppingBag className="w-4 h-4 text-amber-800 shrink-0 mt-0.5" />
              <p className="leading-relaxed">
                <strong>Masuk untuk melanjutkan pembelian.</strong> Silakan masuk
                ke akun konsumenmu atau daftar akun baru terlebih dahulu sebelum
                memesan paket surplus makanan.
              </p>
            </div>
          )}

          {/* Toggle Peran: Konsumen | Mitra */}
          <div
            role="tablist"
            aria-label="Pilih peran akun"
            className="mt-6 p-1.5 grid grid-cols-2 gap-2 rounded-xl bg-[#E7EFE8] border border-emerald-900/12"
          >
            {ROLE_OPTIONS.map((option) => {
              const OptionIcon = option.Icon;
              const isSelected = role === option.id;

              return (
                <button
                  key={option.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => handleRoleChange(option.id)}
                  className={[
                    'flex items-center gap-3 p-3 rounded-lg text-left transition-all duration-200 cursor-pointer',
                    'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40',
                    isSelected
                      ? 'bg-ivory text-primary border border-primary/35 shadow-xs'
                      : 'bg-white/60 text-gray-600 border border-transparent hover:bg-white/90 hover:text-gray-900',
                  ].join(' ')}
                >
                  <span
                    className={[
                      'w-9 h-9 rounded-lg flex items-center justify-center shrink-0 transition-colors',
                      isSelected
                        ? 'bg-primary-soft text-primary'
                        : 'bg-gray-200/75 text-gray-600',
                    ].join(' ')}
                  >
                    <OptionIcon className="w-4 h-4 stroke-2" />
                  </span>
                  <span className="min-w-0">
                    <span
                      className={[
                        'block text-sm leading-tight',
                        isSelected
                          ? 'font-semibold text-primary'
                          : 'font-medium text-gray-800',
                      ].join(' ')}
                    >
                      {option.label}
                    </span>
                    <span className="block text-xs text-gray-500 mt-0.5 truncate">
                      {option.description}
                    </span>
                  </span>
                </button>
              );
            })}
          </div>

          {/* Banner Konteks Peran Aktif */}
          <div className="mt-4 px-3.5 py-3 rounded-xl bg-primary-soft/85 border border-primary/15 flex items-start gap-3">
            <span className="w-8 h-8 rounded-lg bg-white text-primary flex items-center justify-center shrink-0 shadow-2xs mt-0.5">
              <ActiveContextIcon className="w-4 h-4" />
            </span>
            <div className="text-xs leading-relaxed">
              <p className="font-semibold text-primary-dark">
                {activeRole.contextTitle}
              </p>
              <p className="text-gray-700 mt-0.5">{activeRole.contextDesc}</p>
            </div>
          </div>

          {/* Formulir Input Masuk */}
          <form onSubmit={handleSubmit} className="mt-5 space-y-4">
            <div>
              <label
                htmlFor="login-email"
                className="block text-xs sm:text-sm font-semibold text-gray-800 mb-1.5"
              >
                Email
              </label>
              <div className="relative flex items-center">
                <Mail className="w-4 h-4 text-gray-400 absolute left-3.5 pointer-events-none" />
                <input
                  id="login-email"
                  name="email"
                  type="email"
                  required
                  autoComplete="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder={activeRole.emailPlaceholder}
                  className="w-full h-11 pl-10 pr-3.5 rounded-lg bg-white border border-gray-300 text-sm text-gray-900 placeholder:text-gray-400 transition-colors focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="login-password"
                className="block text-xs sm:text-sm font-semibold text-gray-800 mb-1.5"
              >
                Password
              </label>
              <div className="relative flex items-center">
                <Lock className="w-4 h-4 text-gray-400 absolute left-3.5 pointer-events-none" />
                <input
                  id="login-password"
                  name="password"
                  type={showPassword ? 'text' : 'password'}
                  required
                  minLength={6}
                  autoComplete="current-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Masukkan password"
                  className="w-full h-11 pl-10 pr-10 rounded-lg bg-white border border-gray-300 text-sm text-gray-900 placeholder:text-gray-400 transition-colors focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={
                    showPassword ? 'Sembunyikan password' : 'Tampilkan password'
                  }
                  className="absolute right-3 p-1 text-gray-400 hover:text-primary transition-colors cursor-pointer rounded"
                >
                  {showPassword ? (
                    <EyeOff className="w-4 h-4" />
                  ) : (
                    <Eye className="w-4 h-4" />
                  )}
                </button>
              </div>
            </div>

            {/* Ingat Saya & Lupa Password */}
            <div className="flex items-center justify-between gap-3 pt-0.5">
              <label className="inline-flex items-center gap-2 text-xs sm:text-sm text-gray-700 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="w-4 h-4 rounded border-gray-300 accent-primary cursor-pointer"
                />
                <span>Ingat Saya</span>
              </label>

              <button
                type="button"
                onClick={handleForgotPassword}
                className="text-xs sm:text-sm font-semibold text-primary hover:text-primary-dark hover:underline transition-colors cursor-pointer"
              >
                Lupa password?
              </button>
            </div>

            {resetNotice && (
              <div
                role="status"
                className="px-3.5 py-2.5 rounded-lg bg-primary-soft border border-primary/20 text-xs text-primary-dark flex items-start gap-2"
              >
                <CheckCircle2 className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                <span>{resetNotice}</span>
              </div>
            )}

            <Button
              type="submit"
              variant="primary"
              size="lg"
              fullWidth
              className="mt-1 h-11"
            >
              <span>Masuk</span>
              <ArrowRight className="w-4 h-4" />
            </Button>
          </form>

          {/* Tautan Daftar */}
          <div className="mt-6 pt-5 border-t border-emerald-900/10 text-center">
            <p className="text-xs sm:text-sm text-gray-600">
              Belum punya akun?{' '}
              <Link
                to={registerUrl}
                className="font-semibold text-primary hover:text-primary-dark hover:underline transition-colors"
              >
                Daftar Sekarang
              </Link>
            </p>
          </div>
        </div>

        {/* Catatan Keamanan */}
        <p className="text-center text-xs text-gray-500 flex items-center justify-center gap-1.5 pt-2">
          <Lock className="w-3.5 h-3.5 text-primary/80" />
          <span>Data akunmu dilindungi dan tidak dibagikan kepada pihak lain.</span>
        </p>
      </section>
    </div>
  );
}
