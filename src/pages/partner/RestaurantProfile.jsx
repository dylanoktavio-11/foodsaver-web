import { useEffect, useRef, useState } from 'react';
import { useOutletContext } from 'react-router-dom';
import {
  AlertCircle,
  Camera,
  CheckCircle2,
  Clock,
  ImagePlus,
  Mail,
  MapPin,
  Phone,
  RotateCcw,
  Save,
  Star,
  Store,
  Trash2,
  User,
  X,
} from 'lucide-react';
import Button from '../../components/ui/Button';
import { partnerProfile as fallbackProfile } from '../../data/mockData';

function getInitials(name = '') {
  return name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word[0])
    .join('')
    .toUpperCase();
}

export default function RestaurantProfile() {
  const outletContext = useOutletContext() || {};

  const [localProfile, setLocalProfile] = useState(fallbackProfile);
  const [localIsStoreOpen, setLocalIsStoreOpen] = useState(
    fallbackProfile.isOpen
  );

  const profile = outletContext.profile || localProfile;
  const isStoreOpen =
    outletContext.isStoreOpen !== undefined
      ? outletContext.isStoreOpen
      : localIsStoreOpen;

  const [formData, setFormData] = useState({
    restaurantName: profile.restaurantName || 'Dapur Roti Nona',
    ownerName: profile.ownerName || 'Nona Amelia',
    email: profile.email || 'mitra@dapurnona.id',
    whatsapp: profile.whatsapp || '0812 3456 7890',
    address:
      profile.address || 'Jl. Melati Raya No. 18, Bandung, Jawa Barat',
    openTime: profile.openTime || '08:00',
    closeTime: profile.closeTime || '21:00',
  });

  // Foto sampul kustom untuk simulasi progres 90% -> 100%
  const [coverPreview, setCoverPreview] = useState(
    profile.hasCustomCover ? profile.coverImage : ''
  );
  const [coverFileName, setCoverFileName] = useState(
    profile.coverFileName || ''
  );
  const [isDraggingFile, setIsDraggingFile] = useState(false);

  const [notice, setNotice] = useState('');
  const [errorMessage, setErrorMessage] = useState('');

  const fileInputRef = useRef(null);
  const objectUrlRef = useRef(null);

  useEffect(() => {
    return () => {
      if (objectUrlRef.current) {
        URL.revokeObjectURL(objectUrlRef.current);
      }
    };
  }, []);

  const updateSharedProfile = (nextValues) => {
    if (outletContext.setProfile) {
      outletContext.setProfile((prev) => ({ ...prev, ...nextValues }));
    } else {
      setLocalProfile((prev) => ({ ...prev, ...nextValues }));
    }
  };

  const handleToggleStoreStatus = () => {
    const nextOpenState = !isStoreOpen;
    if (outletContext.setIsStoreOpen) {
      outletContext.setIsStoreOpen(nextOpenState);
    } else {
      setLocalIsStoreOpen(nextOpenState);
    }

    setNotice(
      nextOpenState
        ? 'Status toko diaktifkan. Konsumen kini dapat melihat paket surplusmu.'
        : 'Status toko ditutup sementara. Paket surplus disembunyikan dari konsumen.'
    );
  };

  const handleInputChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errorMessage) setErrorMessage('');
  };

  const handleResetForm = () => {
    setFormData({
      restaurantName: profile.restaurantName || 'Dapur Roti Nona',
      ownerName: profile.ownerName || 'Nona Amelia',
      email: profile.email || 'mitra@dapurnona.id',
      whatsapp: profile.whatsapp || '0812 3456 7890',
      address:
        profile.address || 'Jl. Melati Raya No. 18, Bandung, Jawa Barat',
      openTime: profile.openTime || '08:00',
      closeTime: profile.closeTime || '21:00',
    });
    setErrorMessage('');
  };

  const handleSaveProfile = (event) => {
    event.preventDefault();

    const trimmedRestaurant = formData.restaurantName.trim();
    const trimmedOwner = formData.ownerName.trim();
    const trimmedEmail = formData.email.trim();
    const trimmedWhatsapp = formData.whatsapp.trim();
    const trimmedAddress = formData.address.trim();

    if (
      !trimmedRestaurant ||
      !trimmedOwner ||
      !trimmedEmail ||
      !trimmedWhatsapp ||
      !trimmedAddress
    ) {
      setErrorMessage(
        'Mohon lengkapi seluruh data utama restoran dan kontak operasional.'
      );
      return;
    }

    const updatedFields = {
      restaurantName: trimmedRestaurant,
      ownerName: trimmedOwner,
      email: trimmedEmail,
      whatsapp: trimmedWhatsapp,
      address: trimmedAddress,
      openTime: formData.openTime || '08:00',
      closeTime: formData.closeTime || '21:00',
      hasCustomCover: Boolean(coverPreview),
      coverFileName,
      ...(coverPreview ? { coverImage: coverPreview } : {}),
    };

    updateSharedProfile(updatedFields);

    if (typeof window !== 'undefined') {
      window.sessionStorage.setItem('foodSaverPartnerName', trimmedRestaurant);
    }

    setErrorMessage('');
    setNotice('Perubahan profil restoran berhasil disimpan.');
  };

  const applyCoverFile = (file) => {
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      setErrorMessage('Mohon pilih berkas gambar (JPG, PNG, atau WEBP) untuk foto sampul.');
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setErrorMessage('Ukuran foto sampul maksimal 5 MB.');
      return;
    }

    if (objectUrlRef.current) {
      URL.revokeObjectURL(objectUrlRef.current);
    }

    const previewUrl = URL.createObjectURL(file);
    objectUrlRef.current = previewUrl;

    setCoverPreview(previewUrl);
    setCoverFileName(file.name);
    setErrorMessage('');

    updateSharedProfile({
      coverImage: previewUrl,
      hasCustomCover: true,
      coverFileName: file.name,
      profileCompletion: 100,
    });

    setNotice(`Foto sampul "${file.name}" berhasil dimuat. Profil kini 100% lengkap!`);
  };

  const handleFileInputChange = (event) => {
    const file = event.target.files?.[0];
    if (file) {
      applyCoverFile(file);
    }
    event.target.value = '';
  };

  const handleDropCover = (event) => {
    event.preventDefault();
    setIsDraggingFile(false);
    const file = event.dataTransfer.files?.[0];
    if (file) {
      applyCoverFile(file);
    }
  };

  const handleUseSampleCover = () => {
    const sampleUrl = fallbackProfile.coverImage;
    setCoverPreview(sampleUrl);
    setCoverFileName('sampul-dapur-roti-nona.jpg');
    setErrorMessage('');

    updateSharedProfile({
      coverImage: sampleUrl,
      hasCustomCover: true,
      coverFileName: 'sampul-dapur-roti-nona.jpg',
      profileCompletion: 100,
    });

    setNotice('Pratinjau foto sampul toko diterapkan. Profil kini 100% lengkap!');
  };

  const handleRemoveCover = () => {
    if (objectUrlRef.current) {
      URL.revokeObjectURL(objectUrlRef.current);
      objectUrlRef.current = null;
    }
    setCoverPreview('');
    setCoverFileName('');

    updateSharedProfile({
      hasCustomCover: false,
      coverFileName: '',
      profileCompletion: 90,
    });

    setNotice('Foto sampul dihapus. Anda dapat mengunggah foto baru kapan saja.');
  };

  const hasUnsavedChanges =
    formData.restaurantName !== profile.restaurantName ||
    formData.ownerName !== profile.ownerName ||
    formData.email !== profile.email ||
    formData.whatsapp !== profile.whatsapp ||
    formData.address !== profile.address ||
    formData.openTime !== profile.openTime ||
    formData.closeTime !== profile.closeTime;

  const completionPercentage = coverPreview
    ? 100
    : fallbackProfile.profileCompletion || 90;

  const businessInitials =
    getInitials(formData.restaurantName || profile.restaurantName) || 'DR';

  return (
    <div className="space-y-6">
      {/* Header Halaman */}
      <section className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-primary">
            Informasi Mitra
          </p>
          <h1 className="mt-1 text-2xl sm:text-3xl font-bold text-gray-900 tracking-tight">
            Profil Restoran
          </h1>
          <p className="mt-1 text-sm text-gray-600">
            Pastikan informasi usaha yang dilihat konsumen selalu akurat.
          </p>
        </div>

        <div className="shrink-0">
          <span className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white border border-emerald-900/12 text-xs sm:text-sm font-semibold text-gray-700 shadow-2xs">
            <Star className="w-4 h-4 text-accent fill-accent shrink-0" />
            <span>
              Rating {profile.rating || 4.9} ({profile.reviewCount || 128} ulasan)
            </span>
          </span>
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

      {/* Banner Validasi Error */}
      {errorMessage && (
        <div
          role="alert"
          className="flex items-center justify-between gap-3 px-4 py-3 rounded-xl bg-red-50 border border-red-200 text-sm text-red-700 font-medium shadow-2xs"
        >
          <div className="flex items-center gap-2.5">
            <AlertCircle className="w-4.5 h-4.5 text-red-600 shrink-0" />
            <span>{errorMessage}</span>
          </div>
          <button
            type="button"
            onClick={() => setErrorMessage('')}
            aria-label="Tutup pesan kesalahan"
            className="p-1 rounded-md text-red-500 hover:text-red-700 hover:bg-red-100 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* Layout 2 Kolom: Form Data Utama (Kiri) & Panel Status + Kelengkapan (Kanan) */}
      <div className="grid grid-cols-1 lg:grid-cols-[1.55fr_1fr] gap-6 items-start">
        {/* Kolom Kiri: Form Informasi Usaha */}
        <form
          onSubmit={handleSaveProfile}
          className="bg-white rounded-2xl border border-emerald-900/10 p-5 sm:p-6 shadow-2xs space-y-6"
        >
          <div className="flex flex-wrap items-start justify-between gap-3 pb-4 border-b border-gray-100">
            <div>
              <h2 className="text-lg font-bold text-gray-900">
                Informasi Usaha
              </h2>
              <p className="text-xs sm:text-sm text-gray-500 mt-0.5">
                Data utama restoran dan kontak operasional.
              </p>
            </div>
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-primary-soft text-primary text-xs font-semibold">
              <Store className="w-3.5 h-3.5" />
              <span>{profile.category || 'Toko Roti & Pastry'}</span>
            </span>
          </div>

          {/* Kartu Header Identitas Toko */}
          <div className="relative rounded-xl overflow-hidden border border-emerald-900/12 bg-ivory">
            {coverPreview && (
              <div className="h-28 sm:h-32 w-full relative overflow-hidden">
                <img
                  src={coverPreview}
                  alt={`Sampul ${formData.restaurantName}`}
                  className="w-full h-full object-cover"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/15 to-transparent"
                />
              </div>
            )}

            <div className="p-4 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-3.5 min-w-0">
                <div className="w-12 h-12 rounded-xl bg-primary text-white font-heading text-base font-bold flex items-center justify-center shrink-0 shadow-xs">
                  {businessInitials}
                </div>
                <div className="min-w-0">
                  <h3 className="text-base sm:text-lg font-bold text-gray-900 truncate">
                    {formData.restaurantName || 'Dapur Roti Nona'}
                  </h3>
                  <p className="text-xs font-medium text-primary mt-0.5">
                    {profile.activeSinceNote || 'Mitra aktif sejak Januari 2025'}
                  </p>
                </div>
              </div>

              <span
                className={[
                  'inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold border',
                  isStoreOpen
                    ? 'bg-emerald-50 text-primary border-emerald-200'
                    : 'bg-gray-100 text-gray-600 border-gray-200',
                ].join(' ')}
              >
                <span
                  className={`w-2 h-2 rounded-full ${
                    isStoreOpen ? 'bg-primary' : 'bg-gray-400'
                  }`}
                  aria-hidden="true"
                />
                <span>{isStoreOpen ? 'Toko Aktif' : 'Toko Tutup'}</span>
              </span>
            </div>
          </div>

          {/* Grid Input Form */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Nama Restoran */}
            <div className="sm:col-span-2 space-y-1.5">
              <label
                htmlFor="profile-restaurant-name"
                className="block text-xs font-semibold text-gray-700"
              >
                Nama Restoran
              </label>
              <div className="relative">
                <Store className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  id="profile-restaurant-name"
                  name="restaurantName"
                  type="text"
                  value={formData.restaurantName}
                  onChange={handleInputChange}
                  placeholder="Contoh: Dapur Roti Nona"
                  required
                  className="w-full pl-10 pr-3.5 py-2.5 rounded-lg bg-ivory/60 border border-gray-300 text-sm text-gray-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-primary/35 focus:border-primary transition-colors"
                />
              </div>
              <p className="text-xs text-gray-500">
                {profile.activeSinceNote || 'Mitra aktif sejak Januari 2025'}
              </p>
            </div>

            {/* Nama Penanggung Jawab */}
            <div className="space-y-1.5">
              <label
                htmlFor="profile-owner-name"
                className="block text-xs font-semibold text-gray-700"
              >
                Nama Penanggung Jawab
              </label>
              <div className="relative">
                <User className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  id="profile-owner-name"
                  name="ownerName"
                  type="text"
                  value={formData.ownerName}
                  onChange={handleInputChange}
                  placeholder="Nama lengkap penanggung jawab"
                  required
                  className="w-full pl-10 pr-3.5 py-2.5 rounded-lg bg-ivory/60 border border-gray-300 text-sm text-gray-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-primary/35 focus:border-primary transition-colors"
                />
              </div>
            </div>

            {/* Nomor WhatsApp */}
            <div className="space-y-1.5">
              <label
                htmlFor="profile-whatsapp"
                className="block text-xs font-semibold text-gray-700"
              >
                Nomor WhatsApp
              </label>
              <div className="relative">
                <Phone className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  id="profile-whatsapp"
                  name="whatsapp"
                  type="tel"
                  value={formData.whatsapp}
                  onChange={handleInputChange}
                  placeholder="0812 3456 7890"
                  required
                  className="w-full pl-10 pr-3.5 py-2.5 rounded-lg bg-ivory/60 border border-gray-300 text-sm text-gray-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-primary/35 focus:border-primary transition-colors"
                />
              </div>
            </div>

            {/* Email Usaha */}
            <div className="sm:col-span-2 space-y-1.5">
              <label
                htmlFor="profile-email"
                className="block text-xs font-semibold text-gray-700"
              >
                Email Usaha
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  id="profile-email"
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  placeholder="mitra@dapurnona.id"
                  required
                  className="w-full pl-10 pr-3.5 py-2.5 rounded-lg bg-ivory/60 border border-gray-300 text-sm text-gray-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-primary/35 focus:border-primary transition-colors"
                />
              </div>
            </div>

            {/* Alamat Lengkap */}
            <div className="sm:col-span-2 space-y-1.5">
              <label
                htmlFor="profile-address"
                className="block text-xs font-semibold text-gray-700"
              >
                Alamat Lengkap
              </label>
              <div className="relative">
                <MapPin className="w-4 h-4 text-gray-400 absolute left-3.5 top-3 pointer-events-none" />
                <textarea
                  id="profile-address"
                  name="address"
                  rows={3}
                  value={formData.address}
                  onChange={handleInputChange}
                  placeholder="Alamat lengkap lokasi pengambilan paket surplus"
                  required
                  className="w-full pl-10 pr-3.5 py-2.5 rounded-lg bg-ivory/60 border border-gray-300 text-sm text-gray-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-primary/35 focus:border-primary transition-colors resize-y"
                />
              </div>
            </div>

            {/* Jam Buka */}
            <div className="space-y-1.5">
              <label
                htmlFor="profile-open-time"
                className="block text-xs font-semibold text-gray-700"
              >
                Jam Buka
              </label>
              <div className="relative">
                <Clock className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  id="profile-open-time"
                  name="openTime"
                  type="time"
                  value={formData.openTime}
                  onChange={handleInputChange}
                  required
                  className="w-full pl-10 pr-3.5 py-2.5 rounded-lg bg-ivory/60 border border-gray-300 text-sm text-gray-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-primary/35 focus:border-primary transition-colors"
                />
              </div>
            </div>

            {/* Jam Tutup */}
            <div className="space-y-1.5">
              <label
                htmlFor="profile-close-time"
                className="block text-xs font-semibold text-gray-700"
              >
                Jam Tutup
              </label>
              <div className="relative">
                <Clock className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  id="profile-close-time"
                  name="closeTime"
                  type="time"
                  value={formData.closeTime}
                  onChange={handleInputChange}
                  required
                  className="w-full pl-10 pr-3.5 py-2.5 rounded-lg bg-ivory/60 border border-gray-300 text-sm text-gray-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-primary/35 focus:border-primary transition-colors"
                />
              </div>
            </div>
          </div>

          {/* Tombol Aksi Simpan */}
          <div className="pt-2 flex flex-wrap items-center justify-end gap-3 border-t border-gray-100">
            {hasUnsavedChanges && (
              <Button
                type="button"
                variant="secondary"
                size="md"
                onClick={handleResetForm}
              >
                <RotateCcw className="w-4 h-4" />
                <span>Batalkan Perubahan</span>
              </Button>
            )}

            <Button type="submit" variant="primary" size="md">
              <Save className="w-4 h-4" />
              <span>Simpan Perubahan</span>
            </Button>
          </div>
        </form>

        {/* Kolom Kanan: Panel Status Toko & Kelengkapan Profil */}
        <aside className="space-y-6">
          {/* Panel 1: Toggle Status Toko */}
          <section
            aria-labelledby="store-status-heading"
            className="bg-white rounded-2xl border border-emerald-900/10 p-5 sm:p-6 shadow-2xs space-y-4"
          >
            <div className="flex items-center justify-between gap-2">
              <h2
                id="store-status-heading"
                className="text-lg font-bold text-gray-900"
              >
                Status Toko
              </h2>
              <span
                className={[
                  'px-2.5 py-0.5 rounded-full text-xs font-semibold',
                  isStoreOpen
                    ? 'bg-emerald-100 text-primary'
                    : 'bg-gray-100 text-gray-600',
                ].join(' ')}
              >
                {isStoreOpen ? 'Open' : 'Tutup'}
              </span>
            </div>

            <div
              className={[
                'p-4 rounded-xl border transition-colors flex items-center justify-between gap-4',
                isStoreOpen
                  ? 'bg-ivory border-emerald-200'
                  : 'bg-gray-50 border-gray-200',
              ].join(' ')}
            >
              <div className="min-w-0 space-y-0.5">
                <p className="text-sm font-bold text-gray-900">
                  {isStoreOpen ? 'Toko sedang aktif' : 'Toko sedang tutup'}
                </p>
                <p className="text-xs text-gray-600 leading-relaxed">
                  {isStoreOpen
                    ? 'Konsumen dapat melihat surplusmu.'
                    : 'Paket surplus disembunyikan sementara dari pencarian konsumen.'}
                </p>
              </div>

              <button
                type="button"
                role="switch"
                aria-checked={isStoreOpen}
                aria-label="Ubah status operasional toko"
                onClick={handleToggleStoreStatus}
                className={[
                  'relative inline-flex h-7 w-12 shrink-0 rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out cursor-pointer',
                  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50 focus-visible:ring-offset-2',
                  isStoreOpen ? 'bg-primary' : 'bg-gray-300',
                ].join(' ')}
              >
                <span
                  aria-hidden="true"
                  className={[
                    'pointer-events-none inline-block h-6 w-6 transform rounded-full bg-white shadow-sm ring-0 transition duration-200 ease-in-out',
                    isStoreOpen ? 'translate-x-5' : 'translate-x-0',
                  ].join(' ')}
                />
              </button>
            </div>

            <div className="flex items-center justify-between text-xs text-gray-500 pt-1">
              <span>Jam operasional terjadwal</span>
              <span className="font-semibold text-gray-800">
                {formData.openTime} – {formData.closeTime} WIB
              </span>
            </div>
          </section>

          {/* Panel 2: Kartu Progres Kelengkapan Profil & Unggah Foto Sampul */}
          <section
            aria-labelledby="profile-completion-heading"
            className="bg-white rounded-2xl border border-emerald-900/10 p-5 sm:p-6 shadow-2xs space-y-4"
          >
            <div className="flex items-start gap-3.5">
              <div className="w-11 h-11 rounded-xl bg-primary-soft text-primary border border-emerald-200/80 flex items-center justify-center shrink-0">
                <CheckCircle2 className="w-5.5 h-5.5" />
              </div>

              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between gap-2">
                  <h2
                    id="profile-completion-heading"
                    className="text-base font-bold text-gray-900"
                  >
                    Profil {completionPercentage}% lengkap
                  </h2>
                  <span className="text-xs font-bold text-primary">
                    {completionPercentage}%
                  </span>
                </div>
                <p className="mt-1 text-xs text-gray-600 leading-relaxed">
                  {coverPreview
                    ? 'Seluruh informasi utama dan foto sampul restoran telah lengkap.'
                    : fallbackProfile.completionHint ||
                      'Tambahkan foto sampul untuk meningkatkan kepercayaan konsumen.'}
                </p>
              </div>
            </div>

            {/* Progress Bar */}
            <div
              role="progressbar"
              aria-valuenow={completionPercentage}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-label={`Kelengkapan profil ${completionPercentage} persen`}
              className="w-full h-2.5 rounded-full bg-ivory border border-emerald-900/10 overflow-hidden"
            >
              <div
                style={{ width: `${completionPercentage}%` }}
                className="h-full rounded-full bg-primary transition-all duration-300"
              />
            </div>

            {/* Area Unggah & Pratinjau Foto Sampul */}
            <div className="pt-1 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-gray-700">
                  Foto Sampul Restoran
                </span>
                {coverFileName && (
                  <span className="text-[11px] text-gray-500 truncate max-w-[160px]">
                    {coverFileName}
                  </span>
                )}
              </div>

              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleFileInputChange}
                className="hidden"
                aria-label="Pilih berkas foto sampul restoran"
              />

              {coverPreview ? (
                <div className="space-y-3">
                  {/* Pratinjau Aktif Foto Sampul */}
                  <div className="relative rounded-xl overflow-hidden border border-emerald-900/12 aspect-[16/9] bg-gray-100 group">
                    <img
                      src={coverPreview}
                      alt={`Pratinjau foto sampul ${formData.restaurantName}`}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/15 to-transparent flex flex-col justify-end p-3.5 text-white">
                      <span className="text-[10px] font-semibold uppercase tracking-wider text-white/80">
                        Pratinjau Tampilan Konsumen
                      </span>
                      <p className="font-heading text-sm font-bold leading-snug truncate">
                        {formData.restaurantName || 'Dapur Roti Nona'}
                      </p>
                      <p className="text-[11px] text-white/85 truncate">
                        Ambil pukul {formData.openTime}–{formData.closeTime} WIB
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2.5">
                    <Button
                      type="button"
                      variant="secondary"
                      size="sm"
                      fullWidth
                      onClick={() => fileInputRef.current?.click()}
                    >
                      <Camera className="w-3.5 h-3.5" />
                      <span>Ganti Foto</span>
                    </Button>
                    <Button
                      type="button"
                      variant="danger"
                      size="sm"
                      onClick={handleRemoveCover}
                      aria-label="Hapus foto sampul"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      <span>Hapus</span>
                    </Button>
                  </div>
                </div>
              ) : (
                <div className="space-y-2.5">
                  {/* Dropzone Unggah Foto Sampul dengan Pratinjau Kerangka */}
                  <div
                    onDragOver={(event) => {
                      event.preventDefault();
                      setIsDraggingFile(true);
                    }}
                    onDragLeave={() => setIsDraggingFile(false)}
                    onDrop={handleDropCover}
                    onClick={() => fileInputRef.current?.click()}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(event) => {
                      if (event.key === 'Enter' || event.key === ' ') {
                        event.preventDefault();
                        fileInputRef.current?.click();
                      }
                    }}
                    className={[
                      'rounded-xl border-2 border-dashed p-4 text-center transition-colors cursor-pointer space-y-2.5',
                      'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40',
                      isDraggingFile
                        ? 'border-primary bg-primary-soft/60'
                        : 'border-emerald-900/20 bg-ivory/75 hover:border-primary hover:bg-primary-soft/35',
                    ].join(' ')}
                  >
                    <div className="w-10 h-10 rounded-xl bg-white border border-emerald-900/10 text-primary flex items-center justify-center mx-auto shadow-2xs">
                      <ImagePlus className="w-5 h-5" />
                    </div>
                    <div className="space-y-0.5">
                      <p className="text-xs font-semibold text-gray-800">
                        Klik untuk unggah atau tarik foto sampul ke sini
                      </p>
                      <p className="text-[11px] text-gray-500">
                        Format JPG, PNG, atau WEBP (maks. 5 MB • rasio 16:9 disarankan)
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between gap-2 pt-0.5">
                    <Button
                      type="button"
                      variant="secondary"
                      size="sm"
                      fullWidth
                      onClick={() => fileInputRef.current?.click()}
                    >
                      <Camera className="w-3.5 h-3.5" />
                      <span>Unggah Foto Sampul</span>
                    </Button>

                    <button
                      type="button"
                      onClick={handleUseSampleCover}
                      className="text-xs font-semibold text-primary hover:text-primary-dark underline underline-offset-2 whitespace-nowrap px-2 py-1.5 cursor-pointer"
                    >
                      Coba Pratinjau Contoh
                    </button>
                  </div>
                </div>
              )}
            </div>
          </section>
        </aside>
      </div>
    </div>
  );
}
