import { useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  Building2,
  Check,
  Eye,
  EyeOff,
  Leaf,
  Lock,
  Mail,
  Phone,
  ShoppingBag,
  Store,
  User,
  Users,
} from 'lucide-react';
import Button from '../../components/ui/Button';
import { partnerProfile } from '../../data/mockData';
import { getSafeRedirect, setAuthUser } from '../../utils/auth';

const ROLE_OPTIONS = [
  {
    id: 'konsumen',
    label: 'Konsumen',
    description: 'Cari & selamatkan makanan',
    Icon: Users,
    submitLabel: 'Daftar Sebagai Konsumen',
    emailPlaceholder: 'nama@email.com',
  },
  {
    id: 'mitra',
    label: 'Mitra',
    description: 'Kelola surplus makanan',
    Icon: Store,
    submitLabel: 'Daftar Sebagai Mitra',
    emailPlaceholder: partnerProfile.email || 'mitra@restoran.id',
  },
];

const SIGNUP_BENEFITS = [
  'Pendaftaran gratis dan hanya memerlukan beberapa menit',
  'Akses penawaran surplus berkualitas dari mitra kuliner lokal',
  'Pantau kontribusi nyata dalam mengurangi limbah makanan',
];

export default function Register() {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const role = searchParams.get('role') === 'mitra' ? 'mitra' : 'konsumen';
  const redirectPath = getSafeRedirect(searchParams.get('redirect'));

  const [formData, setFormData] = useState({
    businessName: '',
    fullName: '',
    picName: '',
    phone: '',
    email: '',
    password: '',
    confirmPassword: '',
    agreeTerms: false,
  });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  const activeRole =
    ROLE_OPTIONS.find((option) => option.id === role) || ROLE_OPTIONS[0];

  const handleRoleChange = (nextRole) => {
    const nextParams = {};
    if (nextRole === 'mitra') {
      nextParams.role = 'mitra';
    }
    if (redirectPath) {
      nextParams.redirect = redirectPath;
    }
    setSearchParams(nextParams, { replace: true });
    setErrorMessage('');
  };

  const handleChange = (event) => {
    const { name, value, type, checked } = event.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
    if (errorMessage) {
      setErrorMessage('');
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    if (formData.password !== formData.confirmPassword) {
      setErrorMessage(
        'Konfirmasi password belum sesuai. Silakan periksa kembali.'
      );
      return;
    }

    if (!formData.agreeTerms) {
      setErrorMessage(
        'Harap centang persetujuan Syarat Penggunaan dan Kebijakan Privasi.'
      );
      return;
    }

    setErrorMessage('');

    const displayName =
      role === 'mitra'
        ? formData.businessName.trim()
        : formData.fullName.trim();

    setAuthUser(
      {
        name: displayName,
        email: formData.email.trim(),
        role,
      },
      false
    );

    if (role === 'mitra') {
      if (formData.businessName.trim()) {
        sessionStorage.setItem(
          'foodSaverPartnerName',
          formData.businessName.trim()
        );
      }
      navigate('/mitra');
    } else {
      navigate(redirectPath || '/');
    }
  };

  const loginLinkParams = new URLSearchParams();
  if (role === 'mitra') loginLinkParams.set('role', 'mitra');
  if (redirectPath) loginLinkParams.set('redirect', redirectPath);
  const loginUrl = loginLinkParams.toString()
    ? `/login?${loginLinkParams.toString()}`
    : '/login';

  return (
    <div className="min-h-dvh grid grid-cols-1 lg:grid-cols-[minmax(380px,0.88fr)_1.12fr] bg-ivory">
      {/* Panel Kiri — Ajakan Bergabung (#2E7D32) */}
      <section className="relative overflow-hidden bg-primary text-white px-6 py-8 sm:px-10 lg:px-12 xl:px-16 lg:py-11 flex flex-col justify-between gap-8">
        {/* Aksen Lingkaran Dekoratif Halus */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-36 top-14 w-96 h-96 rounded-full border border-white/15 shadow-[0_0_0_64px_rgba(255,255,255,0.04),0_0_0_128px_rgba(255,255,255,0.025)]"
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
            Jadi bagian dari perubahan
          </p>

          <h1 className="font-heading text-3xl sm:text-4xl xl:text-[2.75rem] font-bold leading-[1.18] tracking-tight text-white">
            Mulai langkah baikmu bersama FoodSaver
          </h1>

          <p className="text-sm sm:text-base text-white/90 leading-relaxed">
            Buat akun untuk menemukan makanan berkualitas dengan lebih hemat
            atau mengubah surplus harian usahamu menjadi dampak nyata bagi
            sesama.
          </p>

          {/* Daftar Nilai Tambah */}
          <ul className="pt-2 space-y-3">
            {SIGNUP_BENEFITS.map((benefit) => (
              <li
                key={benefit}
                className="flex items-center gap-3 text-xs sm:text-sm text-emerald-50"
              >
                <span className="w-6 h-6 rounded-full bg-white/20 text-white flex items-center justify-center shrink-0">
                  <Check className="w-3.5 h-3.5 stroke-[2.5]" />
                </span>
                <span>{benefit}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Kutipan Penutup */}
        <blockquote className="relative z-10 hidden sm:block max-w-md pl-4 border-l-2 border-emerald-200/70 text-xs sm:text-sm text-emerald-50/90 leading-relaxed">
          “Perubahan besar dimulai dari keputusan sederhana untuk tidak membuang
          makanan layak konsumsi.”
        </blockquote>
      </section>

      {/* Panel Kanan — Formulir Daftar (#FFFFF0) */}
      <section className="relative bg-ivory px-6 py-8 sm:px-10 lg:px-14 xl:px-20 lg:py-9 flex flex-col justify-between">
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
        <div className="w-full max-w-140 mx-auto my-auto py-3 lg:py-4">
          <div className="space-y-1">
            <h2 className="font-heading text-2xl sm:text-3xl font-bold text-gray-900 tracking-tight">
              Buat Akun
            </h2>
            <p className="text-sm text-gray-600">
              Pilih peran pendaftaran dan lengkapi data di bawah ini.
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
                <strong>Daftar untuk melanjutkan pembelian.</strong> Buat akun
                konsumen terlebih dahulu agar kamu dapat membeli paket surplus
                makanan dan menerima kode pengambilan.
              </p>
            </div>
          )}

          {/* Toggle Peran: Konsumen | Mitra */}
          <div
            role="tablist"
            aria-label="Pilih peran pendaftaran"
            className="mt-5 p-1.5 grid grid-cols-2 gap-2 rounded-xl bg-[#E7EFE8] border border-emerald-900/12"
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

          {/* Formulir Pendaftaran Dinamis */}
          <form
            onSubmit={handleSubmit}
            className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-3.5"
          >
            {role === 'mitra' ? (
              <>
                {/* Mitra Baris 1: Nama Resto/Usaha (Full Width) */}
                <div className="sm:col-span-2">
                  <label
                    htmlFor="reg-business-name"
                    className="block text-xs sm:text-sm font-semibold text-gray-800 mb-1.5"
                  >
                    Nama Resto/Usaha
                  </label>
                  <div className="relative flex items-center">
                    <Building2 className="w-4 h-4 text-gray-400 absolute left-3.5 pointer-events-none" />
                    <input
                      id="reg-business-name"
                      name="businessName"
                      type="text"
                      required
                      autoComplete="organization"
                      value={formData.businessName}
                      onChange={handleChange}
                      placeholder={`Contoh: ${partnerProfile.restaurantName}`}
                      className="w-full h-11 pl-10 pr-3.5 rounded-lg bg-white border border-gray-300 text-sm text-gray-900 placeholder:text-gray-400 transition-colors focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
                    />
                  </div>
                </div>

                {/* Mitra Baris 2: Nama Penanggung Jawab & No Telp */}
                <div>
                  <label
                    htmlFor="reg-pic-name"
                    className="block text-xs sm:text-sm font-semibold text-gray-800 mb-1.5"
                  >
                    Nama Penanggung Jawab
                  </label>
                  <div className="relative flex items-center">
                    <User className="w-4 h-4 text-gray-400 absolute left-3.5 pointer-events-none" />
                    <input
                      id="reg-pic-name"
                      name="picName"
                      type="text"
                      required
                      autoComplete="name"
                      value={formData.picName}
                      onChange={handleChange}
                      placeholder="Masukkan nama lengkap"
                      className="w-full h-11 pl-10 pr-3.5 rounded-lg bg-white border border-gray-300 text-sm text-gray-900 placeholder:text-gray-400 transition-colors focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="reg-phone-mitra"
                    className="block text-xs sm:text-sm font-semibold text-gray-800 mb-1.5"
                  >
                    No Telp
                  </label>
                  <div className="relative flex items-center">
                    <Phone className="w-4 h-4 text-gray-400 absolute left-3.5 pointer-events-none" />
                    <input
                      id="reg-phone-mitra"
                      name="phone"
                      type="tel"
                      inputMode="tel"
                      required
                      autoComplete="tel"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="08xxxxxxxxxx"
                      className="w-full h-11 pl-10 pr-3.5 rounded-lg bg-white border border-gray-300 text-sm text-gray-900 placeholder:text-gray-400 transition-colors focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
                    />
                  </div>
                </div>
              </>
            ) : (
              <>
                {/* Konsumen Baris 1: Nama Lengkap & Nomor Telp */}
                <div>
                  <label
                    htmlFor="reg-full-name"
                    className="block text-xs sm:text-sm font-semibold text-gray-800 mb-1.5"
                  >
                    Nama Lengkap
                  </label>
                  <div className="relative flex items-center">
                    <User className="w-4 h-4 text-gray-400 absolute left-3.5 pointer-events-none" />
                    <input
                      id="reg-full-name"
                      name="fullName"
                      type="text"
                      required
                      autoComplete="name"
                      value={formData.fullName}
                      onChange={handleChange}
                      placeholder="Masukkan nama lengkap"
                      className="w-full h-11 pl-10 pr-3.5 rounded-lg bg-white border border-gray-300 text-sm text-gray-900 placeholder:text-gray-400 transition-colors focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="reg-phone-konsumen"
                    className="block text-xs sm:text-sm font-semibold text-gray-800 mb-1.5"
                  >
                    Nomor Telp
                  </label>
                  <div className="relative flex items-center">
                    <Phone className="w-4 h-4 text-gray-400 absolute left-3.5 pointer-events-none" />
                    <input
                      id="reg-phone-konsumen"
                      name="phone"
                      type="tel"
                      inputMode="tel"
                      required
                      autoComplete="tel"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="08xxxxxxxxxx"
                      className="w-full h-11 pl-10 pr-3.5 rounded-lg bg-white border border-gray-300 text-sm text-gray-900 placeholder:text-gray-400 transition-colors focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
                    />
                  </div>
                </div>
              </>
            )}

            {/* Email (Full Width di kedua peran) */}
            <div className="sm:col-span-2">
              <label
                htmlFor="reg-email"
                className="block text-xs sm:text-sm font-semibold text-gray-800 mb-1.5"
              >
                Email
              </label>
              <div className="relative flex items-center">
                <Mail className="w-4 h-4 text-gray-400 absolute left-3.5 pointer-events-none" />
                <input
                  id="reg-email"
                  name="email"
                  type="email"
                  required
                  autoComplete="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder={activeRole.emailPlaceholder}
                  className="w-full h-11 pl-10 pr-3.5 rounded-lg bg-white border border-gray-300 text-sm text-gray-900 placeholder:text-gray-400 transition-colors focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
                />
              </div>
            </div>

            {/* Password & Konfirmasi Password */}
            <div>
              <label
                htmlFor="reg-password"
                className="block text-xs sm:text-sm font-semibold text-gray-800 mb-1.5"
              >
                Password
              </label>
              <div className="relative flex items-center">
                <Lock className="w-4 h-4 text-gray-400 absolute left-3.5 pointer-events-none" />
                <input
                  id="reg-password"
                  name="password"
                  type={showPassword ? 'text' : 'password'}
                  required
                  minLength={8}
                  autoComplete="new-password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="Minimal 8 karakter"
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

            <div>
              <label
                htmlFor="reg-confirm-password"
                className="block text-xs sm:text-sm font-semibold text-gray-800 mb-1.5"
              >
                Konfirmasi Password
              </label>
              <div className="relative flex items-center">
                <Lock className="w-4 h-4 text-gray-400 absolute left-3.5 pointer-events-none" />
                <input
                  id="reg-confirm-password"
                  name="confirmPassword"
                  type={showConfirmPassword ? 'text' : 'password'}
                  required
                  minLength={8}
                  autoComplete="new-password"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  placeholder="Ulangi password"
                  className="w-full h-11 pl-10 pr-10 rounded-lg bg-white border border-gray-300 text-sm text-gray-900 placeholder:text-gray-400 transition-colors focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
                />
                <button
                  type="button"
                  onClick={() => setShowConfirmPassword((prev) => !prev)}
                  aria-label={
                    showConfirmPassword
                      ? 'Sembunyikan konfirmasi password'
                      : 'Tampilkan konfirmasi password'
                  }
                  className="absolute right-3 p-1 text-gray-400 hover:text-primary transition-colors cursor-pointer rounded"
                >
                  {showConfirmPassword ? (
                    <EyeOff className="w-4 h-4" />
                  ) : (
                    <Eye className="w-4 h-4" />
                  )}
                </button>
              </div>
            </div>

            {/* Checkbox Persetujuan */}
            <div className="sm:col-span-2 pt-0.5">
              <label className="inline-flex items-start gap-2.5 text-xs sm:text-sm text-gray-700 cursor-pointer select-none leading-relaxed">
                <input
                  type="checkbox"
                  name="agreeTerms"
                  required
                  checked={formData.agreeTerms}
                  onChange={handleChange}
                  className="mt-0.5 w-4 h-4 rounded border-gray-300 accent-primary cursor-pointer shrink-0"
                />
                <span>
                  Saya menyetujui{' '}
                  <span className="font-semibold text-primary">
                    Syarat Penggunaan
                  </span>{' '}
                  dan{' '}
                  <span className="font-semibold text-primary">
                    Kebijakan Privasi
                  </span>{' '}
                  FoodSaver.
                </span>
              </label>
            </div>

            {/* Pesan Validasi Error */}
            {errorMessage && (
              <div
                role="alert"
                className="sm:col-span-2 px-3.5 py-2.5 rounded-lg bg-red-50 border border-red-200 text-xs text-red-700 flex items-start gap-2"
              >
                <AlertCircle className="w-4 h-4 text-red-600 shrink-0 mt-0.5" />
                <span>{errorMessage}</span>
              </div>
            )}

            {/* Tombol Submit */}
            <div className="sm:col-span-2 pt-0.5">
              <Button
                type="submit"
                variant="primary"
                size="lg"
                fullWidth
                className="h-11"
              >
                <span>{activeRole.submitLabel}</span>
                <ArrowRight className="w-4 h-4" />
              </Button>
            </div>
          </form>

          {/* Tautan Masuk */}
          <div className="mt-5 pt-4 border-t border-emerald-900/10 text-center">
            <p className="text-xs sm:text-sm text-gray-600">
              Sudah punya akun?{' '}
              <Link
                to={loginUrl}
                className="font-semibold text-primary hover:text-primary-dark hover:underline transition-colors"
              >
                Masuk Disini
              </Link>
            </p>
          </div>
        </div>

        {/* Catatan Keamanan */}
        <p className="text-center text-xs text-gray-500 flex items-center justify-center gap-1.5 pt-2">
          <Lock className="w-3.5 h-3.5 text-primary/80" />
          <span>Data akunmu disimpan dengan aman sesuai standar privasi.</span>
        </p>
      </section>
    </div>
  );
}
