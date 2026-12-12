import { FormEvent, ReactNode, useEffect, useState } from 'react'

const marketPhoto =
  'https://images.unsplash.com/photo-1606237906294-ae86d103d715?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&q=85&w=1200'

type IconName =
  | 'arrow'
  | 'bag'
  | 'box'
  | 'building'
  | 'check'
  | 'clock'
  | 'heart'
  | 'leaf'
  | 'lock'
  | 'location'
  | 'mail'
  | 'menu'
  | 'phone'
  | 'plus'
  | 'search'
  | 'shop'
  | 'users'
  | 'x'

function Icon({ name, size = 20 }: { name: IconName; size?: number }) {
  const paths: Record<IconName, ReactNode> = {
    arrow: <><path d="M5 12h14" /><path d="m13 6 6 6-6 6" /></>,
    bag: <><path d="M6 8h12l-1 12H7L6 8Z" /><path d="M9 9V6a3 3 0 0 1 6 0v3" /></>,
    box: <><path d="m4 7 8-4 8 4-8 4-8-4Z" /><path d="m4 7 8 4 8-4v10l-8 4-8-4V7Z" /><path d="M12 11v10" /></>,
    building: <><path d="M4 21V6l8-3 8 3v15" /><path d="M8 9h2M14 9h2M8 13h2M14 13h2M10 21v-4h4v4" /></>,
    check: <path d="m5 12 4 4L19 6" />,
    clock: <><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></>,
    heart: <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1.1-1.1a5.5 5.5 0 0 0-.1-7.8Z" />,
    leaf: <><path d="M20 4c-8 0-14 4-14 10 0 3 2 5 5 5 6 0 9-7 9-15Z" /><path d="M4 21c2-5 6-8 11-11" /></>,
    lock: <><rect x="4" y="10" width="16" height="11" rx="2" /><path d="M8 10V7a4 4 0 0 1 8 0v3" /></>,
    location: <><path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z" /><circle cx="12" cy="10" r="2.5" /></>,
    mail: <><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 7 9 6 9-6" /></>,
    menu: <><path d="M4 7h16M4 12h16M4 17h16" /></>,
    phone: <><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 2 .7 2.9a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.2-1.2a2 2 0 0 1 2.1-.5c.9.3 1.9.6 2.9.7a2 2 0 0 1 1.7 2Z" /></>,
    plus: <><path d="M12 5v14M5 12h14" /></>,
    search: <><circle cx="11" cy="11" r="7" /><path d="m20 20-4-4" /></>,
    shop: <><path d="M4 10v10h16V10" /><path d="M3 10 5 4h14l2 6M8 20v-6h8v6" /><path d="M3 10a3 3 0 0 0 5 0 3 3 0 0 0 4 0 3 3 0 0 0 4 0 3 3 0 0 0 5 0" /></>,
    users: <><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M22 21v-2a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8" /></>,
    x: <><path d="m6 6 12 12M18 6 6 18" /></>,
  }

  return (
    <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      {paths[name]}
    </svg>
  )
}

const steps = [
  { icon: 'search' as const, number: '01', title: 'Temukan makanan', text: 'Jelajahi surplus makanan berkualitas dari toko dan restoran di sekitarmu.' },
  { icon: 'bag' as const, number: '02', title: 'Pesan dengan hemat', text: 'Pilih paket favoritmu, pesan secara praktis, dan bayar lebih murah.' },
  { icon: 'location' as const, number: '03', title: 'Ambil tepat waktu', text: 'Datang sesuai waktu pengambilan dan nikmati makanan yang kamu selamatkan.' },
]

const deals = [
  { shop: 'Dapur Roti Nona', title: 'Paket Roti Artisan', old: 'Rp65.000', price: 'Rp25.000', discount: 'HEMAT 62%', time: 'Ambil sebelum 20.00', image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&q=80&w=600' },
  { shop: 'Kebun Segar Mart', title: 'Kotak Sayur Pilihan', old: 'Rp48.000', price: 'Rp18.000', discount: 'HEMAT 63%', time: 'Ambil sebelum 18.30', image: 'https://images.unsplash.com/photo-1566385101042-1a0aa0c1268c?auto=format&fit=crop&q=80&w=600' },
  { shop: 'Bento Harian', title: 'Bento Komplit', old: 'Rp42.000', price: 'Rp20.000', discount: 'HEMAT 52%', time: 'Ambil sebelum 21.00', image: 'https://images.unsplash.com/photo-1534604973900-c43ab4c2e0ab?auto=format&fit=crop&q=80&w=600' },
]

function LoginPage() {
  const [role, setRole] = useState<'consumer' | 'restaurant'>('consumer')
  const [message, setMessage] = useState('')

  function submitLogin(event: FormEvent) {
    event.preventDefault()
    if (role === 'restaurant') {
      window.location.hash = '#mitra-dashboard'
      return
    }
    setMessage(`Form login ${role === 'consumer' ? 'konsumen' : 'restoran'} siap dihubungkan ke sistem akun.`)
  }

  return (
    <main className="login-page">
      <section className="login-intro">
        <a className="brand brand-light" href="#beranda" aria-label="Kembali ke beranda Food Saver">
          <span className="brand-mark"><Icon name="leaf" size={22} /></span>
          <span>Food<span>Saver</span></span>
        </a>
        <div className="login-intro-copy">
          <span className="login-eyebrow">BERSAMA KURANGI LIMBAH MAKANAN</span>
          <h1>Satu akun untuk memberi dampak lebih besar.</h1>
          <p>Selamatkan makanan berkualitas sebagai konsumen, atau kelola surplus usahamu sebagai mitra restoran.</p>
          <div className="login-proof">
            <div><strong>47.820</strong><span>porsi terselamatkan</span></div>
            <div><strong>186</strong><span>mitra aktif</span></div>
          </div>
        </div>
        <p className="login-quote">“Setiap makanan yang terselamatkan adalah langkah kecil untuk bumi yang lebih baik.”</p>
      </section>

      <section className="login-form-side">
        <a className="back-link" href="#beranda"><Icon name="arrow" size={17} /> Kembali ke beranda</a>
        <div className="login-card">
          <div className="login-heading">
            <span className="mobile-login-logo"><Icon name="leaf" /></span>
            <h2>Selamat datang kembali</h2>
            <p>Pilih jenis akun untuk melanjutkan ke Food Saver.</p>
          </div>

          <div className="role-switch" role="tablist" aria-label="Pilih jenis akun">
            <button className={role === 'consumer' ? 'role-option active' : 'role-option'} onClick={() => { setRole('consumer'); setMessage('') }} role="tab" aria-selected={role === 'consumer'}>
              <span><Icon name="users" /></span>
              <span><strong>Konsumen</strong><small>Cari & selamatkan makanan</small></span>
            </button>
            <button className={role === 'restaurant' ? 'role-option active' : 'role-option'} onClick={() => { setRole('restaurant'); setMessage('') }} role="tab" aria-selected={role === 'restaurant'}>
              <span><Icon name="shop" /></span>
              <span><strong>Restoran</strong><small>Kelola surplus makanan</small></span>
            </button>
          </div>

          <div className="role-context">
            <span><Icon name={role === 'consumer' ? 'bag' : 'building'} /></span>
            <p><strong>Masuk sebagai {role === 'consumer' ? 'Konsumen' : 'Mitra Restoran'}</strong>{role === 'consumer' ? 'Akses pesanan dan makanan favoritmu.' : 'Akses dashboard, pesanan, dan laporan surplus.'}</p>
          </div>

          <form className="login-form" onSubmit={submitLogin}>
            <label>
              <span>Email</span>
              <div className="field"><Icon name="mail" size={19} /><input type="email" required placeholder={role === 'consumer' ? 'nama@email.com' : 'mitra@restoran.com'} /></div>
            </label>
            <label>
              <span>Kata sandi</span>
              <div className="field"><Icon name="lock" size={19} /><input type="password" required minLength={6} placeholder="Masukkan kata sandi" /></div>
            </label>
            <div className="form-meta">
              <label className="remember"><input type="checkbox" /> <span>Ingat saya</span></label>
              <button type="button" className="link-button">Lupa kata sandi?</button>
            </div>
            <button className="button button-primary login-submit" type="submit">Masuk sebagai {role === 'consumer' ? 'Konsumen' : 'Restoran'} <Icon name="arrow" size={18} /></button>
            {message && <p className="login-message" role="status"><Icon name="check" size={17} /> {message}</p>}
          </form>

          <p className="signup-copy">Belum punya akun? <a className="link-button" href={role === 'consumer' ? '#signup' : '#signup-mitra'}>Daftar {role === 'consumer' ? 'sekarang' : 'sebagai mitra'}</a></p>
          <p className="secure-note"><Icon name="lock" size={14} /> Data akunmu dilindungi dan tidak dibagikan.</p>
        </div>
      </section>
    </main>
  )
}

function SignUpPage() {
  const [role, setRole] = useState<'consumer' | 'restaurant'>(window.location.hash === '#signup-mitra' ? 'restaurant' : 'consumer')
  const [password, setPassword] = useState('')
  const [confirmation, setConfirmation] = useState('')
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')

  function changeRole(nextRole: 'consumer' | 'restaurant') {
    setRole(nextRole)
    setMessage('')
    setError('')
  }

  function submitSignUp(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setMessage('')

    if (password !== confirmation) {
      setError('Konfirmasi kata sandi belum sama. Silakan periksa kembali.')
      return
    }

    setError('')
    if (role === 'restaurant') {
      const form = new FormData(event.currentTarget)
      sessionStorage.setItem('foodSaverPartnerName', String(form.get('businessName') || 'Mitra Food Saver'))
      window.location.hash = '#mitra-dashboard'
      return
    }
    setMessage(`Pendaftaran akun ${role === 'consumer' ? 'konsumen' : 'mitra restoran'} berhasil disiapkan. Silakan masuk untuk melanjutkan.`)
  }

  return (
    <main className="login-page signup-page">
      <section className="login-intro signup-intro">
        <a className="brand brand-light" href="#beranda" aria-label="Kembali ke beranda Food Saver">
          <span className="brand-mark"><Icon name="leaf" size={22} /></span>
          <span>Food<span>Saver</span></span>
        </a>
        <div className="login-intro-copy">
          <span className="login-eyebrow">JADI BAGIAN DARI PERUBAHAN</span>
          <h1>Mulai langkah baikmu bersama Food Saver.</h1>
          <p>Buat akun untuk menemukan makanan berkualitas dengan lebih hemat atau mengubah surplus usahamu menjadi dampak nyata.</p>
          <ul className="signup-benefits">
            <li><span><Icon name="check" size={16} /></span>Daftar gratis dan hanya perlu beberapa menit</li>
            <li><span><Icon name="check" size={16} /></span>Akses penawaran surplus dari mitra lokal</li>
            <li><span><Icon name="check" size={16} /></span>Pantau kontribusimu untuk mengurangi limbah</li>
          </ul>
        </div>
        <p className="login-quote">“Perubahan besar dimulai dari keputusan sederhana untuk tidak membuang makanan.”</p>
      </section>

      <section className="login-form-side signup-form-side">
        <a className="back-link" href="#beranda"><Icon name="arrow" size={17} /> Kembali ke beranda</a>
        <div className="login-card signup-card">
          <div className="login-heading">
            <span className="mobile-login-logo"><Icon name="leaf" /></span>
            <h2>Buat akun baru</h2>
            <p>Pilih jenis akun dan lengkapi data di bawah ini.</p>
          </div>

          <div className="role-switch" role="tablist" aria-label="Pilih jenis akun">
            <button type="button" className={role === 'consumer' ? 'role-option active' : 'role-option'} onClick={() => changeRole('consumer')} role="tab" aria-selected={role === 'consumer'}>
              <span><Icon name="users" /></span>
              <span><strong>Konsumen</strong><small>Cari & selamatkan makanan</small></span>
            </button>
            <button type="button" className={role === 'restaurant' ? 'role-option active' : 'role-option'} onClick={() => changeRole('restaurant')} role="tab" aria-selected={role === 'restaurant'}>
              <span><Icon name="shop" /></span>
              <span><strong>Restoran</strong><small>Kelola surplus makanan</small></span>
            </button>
          </div>

          <form className="login-form signup-form" onSubmit={submitSignUp}>
            {role === 'restaurant' && (
              <label className="full-field">
                <span>Nama restoran atau usaha</span>
                <div className="field"><Icon name="building" size={19} /><input name="businessName" required autoComplete="organization" placeholder="Contoh: Dapur Roti Nona" /></div>
              </label>
            )}
            <label>
              <span>{role === 'consumer' ? 'Nama lengkap' : 'Nama penanggung jawab'}</span>
              <div className="field"><Icon name="users" size={19} /><input name="name" required autoComplete="name" placeholder="Masukkan nama lengkap" /></div>
            </label>
            <label>
              <span>Nomor WhatsApp</span>
              <div className="field"><Icon name="phone" size={18} /><input name="phone" type="tel" required autoComplete="tel" inputMode="tel" placeholder="08xxxxxxxxxx" /></div>
            </label>
            <label className="full-field">
              <span>Email</span>
              <div className="field"><Icon name="mail" size={19} /><input name="email" type="email" required autoComplete="email" placeholder={role === 'consumer' ? 'nama@email.com' : 'mitra@restoran.com'} /></div>
            </label>
            <label>
              <span>Kata sandi</span>
              <div className="field"><Icon name="lock" size={19} /><input name="password" type="password" required minLength={8} autoComplete="new-password" value={password} onChange={(event) => { setPassword(event.target.value); setError('') }} placeholder="Minimal 8 karakter" /></div>
            </label>
            <label>
              <span>Konfirmasi kata sandi</span>
              <div className="field"><Icon name="lock" size={19} /><input name="passwordConfirmation" type="password" required minLength={8} autoComplete="new-password" value={confirmation} onChange={(event) => { setConfirmation(event.target.value); setError('') }} placeholder="Ulangi kata sandi" /></div>
            </label>
            <label className="terms-check full-field">
              <input type="checkbox" required />
              <span>Saya menyetujui <a href="#syarat">Syarat Penggunaan</a> dan <a href="#privasi">Kebijakan Privasi</a> Food Saver.</span>
            </label>
            <button className="button button-primary login-submit full-field" type="submit">Daftar sebagai {role === 'consumer' ? 'Konsumen' : 'Mitra Restoran'} <Icon name="arrow" size={18} /></button>
            {error && <p className="form-error full-field" role="alert">{error}</p>}
            {message && <p className="login-message full-field" role="status"><Icon name="check" size={17} /> {message}</p>}
          </form>

          <p className="signup-copy">Sudah punya akun? <a className="link-button" href="#login">Masuk di sini</a></p>
          <p className="secure-note"><Icon name="lock" size={14} /> Data akunmu disimpan dengan aman.</p>
        </div>
      </section>
    </main>
  )
}

type PartnerItem = {
  id: number
  name: string
  stock: number
  price: string
  status: 'Aktif' | 'Hampir habis'
}

type PartnerOrder = {
  id: string
  customer: string
  initials: string
  item: string
  total: string
  time: string
  status: 'Baru' | 'Disiapkan' | 'Selesai'
}

const initialPartnerItems: PartnerItem[] = [
  { id: 1, name: 'Paket Roti Artisan', stock: 8, price: 'Rp25.000', status: 'Aktif' },
  { id: 2, name: 'Pastry Sore Hari', stock: 3, price: 'Rp18.000', status: 'Hampir habis' },
  { id: 3, name: 'Paket Donat Campur', stock: 6, price: 'Rp22.000', status: 'Aktif' },
]

const initialPartnerOrders: PartnerOrder[] = [
  { id: 'FS-1048', customer: 'Andini Putri', initials: 'AN', item: '2× Paket Roti Artisan', total: 'Rp50.000', time: '10.42', status: 'Baru' },
  { id: 'FS-1047', customer: 'Rafi Fadillah', initials: 'RF', item: '1× Pastry Sore Hari', total: 'Rp18.000', time: '10.18', status: 'Baru' },
  { id: 'FS-1046', customer: 'Nadia S.', initials: 'NS', item: '3× Paket Donat Campur', total: 'Rp66.000', time: '09.55', status: 'Disiapkan' },
  { id: 'FS-1045', customer: 'Bima Ardi', initials: 'BA', item: '1× Paket Roti Artisan', total: 'Rp25.000', time: '09.20', status: 'Selesai' },
  { id: 'FS-1044', customer: 'Tari Wulandari', initials: 'TW', item: '2× Pastry Sore Hari', total: 'Rp36.000', time: '08.46', status: 'Selesai' },
]

function PartnerDashboard({ route }: { route: string }) {
  const [items, setItems] = useState(initialPartnerItems)
  const [orders, setOrders] = useState(initialPartnerOrders)
  const [showAddForm, setShowAddForm] = useState(false)
  const [notice, setNotice] = useState('')
  const [orderFilter, setOrderFilter] = useState<'Semua' | PartnerOrder['status']>('Semua')
  const [businessName, setBusinessName] = useState(sessionStorage.getItem('foodSaverPartnerName') || 'Dapur Roti Nona')
  const businessInitials = businessName.split(' ').slice(0, 2).map((word) => word[0]).join('').toUpperCase()
  const section = route.replace('#', '') || 'mitra-dashboard'

  function addSurplus(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    const stock = Number(form.get('stock'))
    const price = Number(form.get('price')).toLocaleString('id-ID')
    setItems((current) => [
      { id: Date.now(), name: String(form.get('name')), stock, price: `Rp${price}`, status: 'Aktif' },
      ...current,
    ])
    setShowAddForm(false)
    setNotice('Surplus baru berhasil dipublikasikan.')
    event.currentTarget.reset()
  }

  function removeSurplus(item: PartnerItem) {
    setItems((current) => current.filter((entry) => entry.id !== item.id))
    setNotice(`${item.name} berhasil dihapus dari daftar surplus.`)
  }

  function advanceOrder(order: PartnerOrder) {
    const nextStatus = order.status === 'Baru' ? 'Disiapkan' : 'Selesai'
    setOrders((current) => current.map((entry) => entry.id === order.id ? { ...entry, status: nextStatus } : entry))
    setNotice(`Pesanan ${order.id} ditandai ${nextStatus.toLowerCase()}.`)
  }

  function saveProfile(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    const nextName = String(form.get('businessName'))
    sessionStorage.setItem('foodSaverPartnerName', nextName)
    setBusinessName(nextName)
    setNotice('Perubahan profil restoran berhasil disimpan.')
  }

  const navItems = [
    { hash: '#mitra-dashboard', label: 'Ringkasan', icon: 'building' as const },
    { hash: '#surplus-mitra', label: 'Surplus makanan', icon: 'box' as const, count: items.length },
    { hash: '#pesanan-mitra', label: 'Pesanan', icon: 'bag' as const, count: orders.filter((order) => order.status === 'Baru').length },
    { hash: '#dampak-mitra', label: 'Laporan dampak', icon: 'leaf' as const },
    { hash: '#profil-mitra', label: 'Profil restoran', icon: 'shop' as const },
  ]

  return (
    <div className="partner-shell">
      <aside className="partner-sidebar">
        <a className="brand brand-light" href="#mitra-dashboard">
          <span className="brand-mark"><Icon name="leaf" size={22} /></span>
          <span>Food<span>Saver</span></span>
        </a>
        <div className="partner-label">PORTAL MITRA</div>
        <nav className="partner-nav" aria-label="Navigasi mitra">
          {navItems.map((item) => (
            <a className={route === item.hash ? 'active' : ''} href={item.hash} key={item.hash}>
              <Icon name={item.icon} size={19} /> {item.label}
              {item.count !== undefined && <span>{item.count}</span>}
            </a>
          ))}
        </nav>
        <div className="partner-help">
          <span><Icon name="heart" size={19} /></span>
          <strong>Butuh bantuan?</strong>
          <p>Tim mitra kami siap membantu operasional tokomu.</p>
          <a href="mailto:mitra@foodsaver.id">Hubungi tim mitra</a>
        </div>
        <a className="partner-logout" href="#beranda"><Icon name="arrow" size={17} /> Keluar dari akun</a>
      </aside>

      <main className="partner-main">
        <header className="partner-topbar">
          <div>
            <span className="partner-mobile-label">PORTAL MITRA</span>
            <strong>{businessName}</strong>
            <small><span></span> Toko sedang aktif</small>
          </div>
          <div className="partner-profile">
            <span>{businessInitials}</span>
            <p><strong>{businessName}</strong><small>Mitra Restoran</small></p>
          </div>
        </header>

        <div className="partner-content">
          {section === 'mitra-dashboard' && <>
          <section className="partner-welcome">
            <div>
              <span className="kicker">SELAMAT DATANG KEMBALI</span>
              <h1>Halo, Mitra {businessName}.</h1>
              <p>Berikut ringkasan surplus dan pesanan tokomu hari ini.</p>
            </div>
            <button className="button button-primary" onClick={() => { setShowAddForm(true); setNotice('') }}><Icon name="plus" size={18} /> Tambah surplus</button>
          </section>

          {notice && <p className="partner-notice" role="status"><Icon name="check" size={17} /> {notice}</p>}

          {showAddForm && (
            <section className="partner-add-card" aria-labelledby="add-surplus-title">
              <div className="panel-heading">
                <div><h2 id="add-surplus-title">Tambah surplus baru</h2><p>Publikasikan makanan yang tersedia untuk diselamatkan.</p></div>
                <button className="icon-close" onClick={() => setShowAddForm(false)} aria-label="Tutup formulir"><Icon name="x" size={19} /></button>
              </div>
              <form className="partner-add-form" onSubmit={addSurplus}>
                <label><span>Nama paket</span><input name="name" required placeholder="Contoh: Paket Roti Sore" /></label>
                <label><span>Jumlah tersedia</span><input name="stock" required min="1" type="number" placeholder="10" /></label>
                <label><span>Harga jual</span><input name="price" required min="1000" step="1000" type="number" placeholder="25000" /></label>
                <button className="button button-primary" type="submit">Publikasikan surplus</button>
              </form>
            </section>
          )}

          <section className="partner-metrics" aria-label="Ringkasan performa hari ini">
            <article><span className="metric-icon green"><Icon name="bag" /></span><div><small>Pesanan hari ini</small><strong>12</strong><p><b>+20%</b> dari kemarin</p></div></article>
            <article><span className="metric-icon orange"><Icon name="box" /></span><div><small>Paket tersedia</small><strong>{items.reduce((total, item) => total + item.stock, 0)}</strong><p>dari {items.length} produk aktif</p></div></article>
            <article><span className="metric-icon blue"><Icon name="heart" /></span><div><small>Porsi terselamatkan</small><strong>428</strong><p><b>+36</b> minggu ini</p></div></article>
            <article><span className="metric-icon dark"><Icon name="leaf" /></span><div><small>Pendapatan hari ini</small><strong>Rp284rb</strong><p>8 pesanan selesai</p></div></article>
          </section>

          <section className="partner-impact-banner" id="dampak-mitra">
            <div className="impact-banner-icon"><Icon name="leaf" size={26} /></div>
            <div><span>DAMPAK TOKOMU BULAN INI</span><strong>126 porsi makanan berhasil diselamatkan</strong><p>Setara dengan mencegah sekitar 74 kg emisi CO₂. Terima kasih sudah menjadi bagian dari perubahan.</p></div>
            <div className="impact-progress"><span><b style={{ width: '72%' }}></b></span><small>72% menuju target 175 porsi</small></div>
          </section>

          <div className="partner-panels">
            <section className="partner-panel">
              <div className="panel-heading">
                <div><h2>Surplus aktif</h2><p>Paket yang sedang tampil untuk konsumen.</p></div>
                <button className="panel-link" onClick={() => setShowAddForm(true)}>Tambah baru <Icon name="plus" size={15} /></button>
              </div>
              <div className="surplus-table">
                {items.map((item) => (
                  <article key={item.id}>
                    <span className="food-thumb"><Icon name="box" size={21} /></span>
                    <div className="food-info"><strong>{item.name}</strong><small>{item.price} · {item.stock} paket tersisa</small></div>
                    <span className={item.status === 'Aktif' ? 'status-badge active' : 'status-badge low'}>{item.status}</span>
                    <button onClick={() => setNotice(`${item.name} siap dikelola.`)}>Kelola</button>
                  </article>
                ))}
              </div>
            </section>

            <section className="partner-panel orders-panel">
              <div className="panel-heading">
                <div><h2>Pesanan terbaru</h2><p>Perlu segera disiapkan.</p></div>
                <span className="order-count">{orders.filter((order) => order.status === 'Baru').length} baru</span>
              </div>
              <div className="order-list">
                {orders.slice(0, 3).map((order) => <article key={order.id}><span>{order.initials}</span><div><strong>{order.customer}</strong><small>{order.item}</small></div><time>{order.time}</time></article>)}
              </div>
              <a className="orders-action" href="#pesanan-mitra">Lihat semua pesanan <Icon name="arrow" size={16} /></a>
            </section>
          </div>
          </>}

          {section === 'surplus-mitra' && <>
            <section className="partner-page-heading">
              <div><span className="kicker">MANAJEMEN KATALOG</span><h1>Surplus makanan</h1><p>Atur paket makanan yang ditampilkan dan pantau ketersediaannya.</p></div>
              <button className="button button-primary" onClick={() => { setShowAddForm(true); setNotice('') }}><Icon name="plus" size={18} /> Tambah surplus</button>
            </section>
            {notice && <p className="partner-notice" role="status"><Icon name="check" size={17} /> {notice}</p>}
            {showAddForm && (
              <section className="partner-add-card">
                <div className="panel-heading"><div><h2>Tambah surplus baru</h2><p>Data akan langsung masuk ke daftar aktif.</p></div><button className="icon-close" onClick={() => setShowAddForm(false)} aria-label="Tutup formulir"><Icon name="x" size={19} /></button></div>
                <form className="partner-add-form" onSubmit={addSurplus}>
                  <label><span>Nama paket</span><input name="name" required placeholder="Contoh: Paket Roti Sore" /></label>
                  <label><span>Jumlah tersedia</span><input name="stock" required min="1" type="number" placeholder="10" /></label>
                  <label><span>Harga jual</span><input name="price" required min="1000" step="1000" type="number" placeholder="25000" /></label>
                  <button className="button button-primary" type="submit">Publikasikan</button>
                </form>
              </section>
            )}
            <section className="partner-metrics compact-metrics">
              <article><span className="metric-icon green"><Icon name="box" /></span><div><small>Produk aktif</small><strong>{items.length}</strong><p>tampil ke konsumen</p></div></article>
              <article><span className="metric-icon orange"><Icon name="clock" /></span><div><small>Stok menipis</small><strong>{items.filter((item) => item.stock <= 3).length}</strong><p>perlu diperbarui</p></div></article>
              <article><span className="metric-icon dark"><Icon name="bag" /></span><div><small>Total paket</small><strong>{items.reduce((sum, item) => sum + item.stock, 0)}</strong><p>siap diselamatkan</p></div></article>
            </section>
            <section className="partner-panel page-panel">
              <div className="panel-heading"><div><h2>Daftar surplus</h2><p>Diperbarui hari ini, 10.45 WIB.</p></div><span className="order-count">{items.length} produk</span></div>
              <div className="surplus-management">
                {items.map((item) => (
                  <article key={item.id}>
                    <span className="food-thumb"><Icon name="box" size={21} /></span>
                    <div className="food-info"><strong>{item.name}</strong><small>Terbit hari ini · Ambil 17.00–20.00</small></div>
                    <div className="stock-cell"><small>STOK</small><strong>{item.stock} paket</strong></div>
                    <strong className="item-price">{item.price}</strong>
                    <span className={item.status === 'Aktif' ? 'status-badge active' : 'status-badge low'}>{item.status}</span>
                    <div className="row-actions"><button onClick={() => setNotice(`${item.name} siap diedit.`)}>Edit</button><button className="danger-action" onClick={() => removeSurplus(item)}>Hapus</button></div>
                  </article>
                ))}
              </div>
            </section>
          </>}

          {section === 'pesanan-mitra' && <>
            <section className="partner-page-heading"><div><span className="kicker">OPERASIONAL HARI INI</span><h1>Pesanan</h1><p>Proses pesanan masuk dan pastikan semuanya siap tepat waktu.</p></div><span className="date-chip"><Icon name="clock" size={16} /> Hari ini, 24 Mei</span></section>
            {notice && <p className="partner-notice" role="status"><Icon name="check" size={17} /> {notice}</p>}
            <section className="partner-metrics">
              {(['Baru', 'Disiapkan', 'Selesai'] as const).map((status) => <article key={status}><span className={`metric-icon ${status === 'Baru' ? 'orange' : status === 'Selesai' ? 'green' : 'dark'}`}><Icon name={status === 'Selesai' ? 'check' : 'bag'} /></span><div><small>{status}</small><strong>{orders.filter((order) => order.status === status).length}</strong><p>pesanan hari ini</p></div></article>)}
              <article><span className="metric-icon green"><Icon name="bag" /></span><div><small>Nilai pesanan</small><strong>Rp195rb</strong><p>total hari ini</p></div></article>
            </section>
            <section className="partner-panel page-panel">
              <div className="order-tabs" role="tablist" aria-label="Filter pesanan">
                {(['Semua', 'Baru', 'Disiapkan', 'Selesai'] as const).map((filter) => <button className={orderFilter === filter ? 'active' : ''} onClick={() => setOrderFilter(filter)} key={filter}>{filter} <span>{filter === 'Semua' ? orders.length : orders.filter((order) => order.status === filter).length}</span></button>)}
              </div>
              <div className="orders-table">
                {orders.filter((order) => orderFilter === 'Semua' || order.status === orderFilter).map((order) => (
                  <article key={order.id}>
                    <span className="customer-avatar">{order.initials}</span>
                    <div><strong>{order.customer}</strong><small>{order.id} · {order.time} WIB</small></div>
                    <div className="order-item"><strong>{order.item}</strong><small>Ambil sebelum 20.00</small></div>
                    <strong>{order.total}</strong>
                    <span className={`order-status ${order.status.toLowerCase()}`}>{order.status}</span>
                    {order.status !== 'Selesai' ? <button className="row-primary-action" onClick={() => advanceOrder(order)}>{order.status === 'Baru' ? 'Siapkan' : 'Selesaikan'}</button> : <button className="row-secondary-action" onClick={() => setNotice(`Detail pesanan ${order.id} ditampilkan.`)}>Detail</button>}
                  </article>
                ))}
              </div>
            </section>
          </>}

          {section === 'dampak-mitra' && <>
            <section className="partner-page-heading"><div><span className="kicker">KONTRIBUSI RESTORANMU</span><h1>Laporan dampak</h1><p>Lihat perubahan positif dari setiap porsi yang berhasil diselamatkan.</p></div><button className="button button-ghost" onClick={() => setNotice('Laporan dampak siap diunduh.')}>Unduh laporan</button></section>
            {notice && <p className="partner-notice" role="status"><Icon name="check" size={17} /> {notice}</p>}
            <section className="impact-hero-card">
              <div><span>DAMPAK SEJAK BERGABUNG</span><strong>428 porsi</strong><p>Makanan berkualitas telah menemukan rumah baru berkat usahamu.</p></div>
              <div className="impact-ring"><span><Icon name="leaf" size={28} /></span><strong>83%</strong><small>target tahunan</small></div>
            </section>
            <section className="partner-metrics impact-metrics">
              <article><span className="metric-icon green"><Icon name="box" /></span><div><small>Makanan diselamatkan</small><strong>214 kg</strong><p>setara 428 porsi</p></div></article>
              <article><span className="metric-icon dark"><Icon name="leaf" /></span><div><small>Emisi dicegah</small><strong>251 kg</strong><p>estimasi CO₂e</p></div></article>
              <article><span className="metric-icon orange"><Icon name="heart" /></span><div><small>Nilai terselamatkan</small><strong>Rp8,4jt</strong><p>dari potensi terbuang</p></div></article>
            </section>
            <div className="impact-layout">
              <section className="partner-panel impact-chart-card">
                <div className="panel-heading"><div><h2>Porsi terselamatkan</h2><p>Performa enam bulan terakhir.</p></div><select aria-label="Periode laporan"><option>6 bulan</option><option>12 bulan</option></select></div>
                <div className="impact-chart" aria-label="Grafik porsi terselamatkan per bulan">
                  {[42, 58, 49, 76, 68, 88].map((value, index) => <div key={index}><span><b style={{ height: `${value}%` }}></b></span><small>{['Des', 'Jan', 'Feb', 'Mar', 'Apr', 'Mei'][index]}</small></div>)}
                </div>
              </section>
              <section className="partner-panel milestone-card">
                <div className="panel-heading"><div><h2>Pencapaian terbaru</h2><p>Teruskan dampak baikmu.</p></div></div>
                <div className="milestone"><span><Icon name="heart" /></span><div><strong>Penyelamat 400 porsi</strong><p>Diraih pada 18 Mei 2025</p></div></div>
                <div className="milestone"><span><Icon name="leaf" /></span><div><strong>Mitra rendah limbah</strong><p>Rasio penyelamatan di atas 80%</p></div></div>
                <div className="next-milestone"><small>TARGET BERIKUTNYA</small><strong>500 porsi terselamatkan</strong><div><span style={{ width: '86%' }}></span></div><p>72 porsi lagi menuju target</p></div>
              </section>
            </div>
          </>}

          {section === 'profil-mitra' && <>
            <section className="partner-page-heading"><div><span className="kicker">INFORMASI MITRA</span><h1>Profil restoran</h1><p>Pastikan informasi usaha yang dilihat konsumen selalu akurat.</p></div></section>
            {notice && <p className="partner-notice" role="status"><Icon name="check" size={17} /> {notice}</p>}
            <form className="profile-layout" onSubmit={saveProfile}>
              <section className="partner-panel profile-card">
                <div className="panel-heading"><div><h2>Informasi usaha</h2><p>Data utama restoran dan kontak operasional.</p></div></div>
                <div className="profile-cover"><div className="profile-logo">{businessInitials}</div><div><strong>{businessName}</strong><span>Mitra aktif sejak Januari 2025</span></div></div>
                <div className="profile-form-grid">
                  <label className="full-field"><span>Nama restoran</span><input name="businessName" defaultValue={businessName} required /></label>
                  <label><span>Nama penanggung jawab</span><input defaultValue="Nona Amelia" required /></label>
                  <label><span>Nomor WhatsApp</span><input defaultValue="0812 3456 7890" required /></label>
                  <label className="full-field"><span>Email usaha</span><input type="email" defaultValue="mitra@dapurnona.id" required /></label>
                  <label className="full-field"><span>Alamat lengkap</span><textarea defaultValue="Jl. Melati Raya No. 18, Bandung, Jawa Barat" rows={3} required /></label>
                  <label><span>Jam buka</span><input type="time" defaultValue="08:00" /></label>
                  <label><span>Jam tutup</span><input type="time" defaultValue="21:00" /></label>
                </div>
                <button className="button button-primary profile-save" type="submit">Simpan perubahan</button>
              </section>
              <aside className="profile-side">
                <section className="partner-panel">
                  <h2>Status toko</h2>
                  <label className="store-toggle"><span><strong>Toko sedang aktif</strong><small>Konsumen dapat melihat surplusmu.</small></span><input type="checkbox" defaultChecked /></label>
                </section>
                <section className="partner-panel completion-card">
                  <span className="metric-icon green"><Icon name="check" /></span><div><strong>Profil 90% lengkap</strong><p>Tambahkan foto sampul untuk meningkatkan kepercayaan konsumen.</p><div><span style={{ width: '90%' }}></span></div></div>
                </section>
              </aside>
            </form>
          </>}
        </div>
      </main>
    </div>
  )
}

const catalog = [
  { ...deals[0], id: 'roti-artisan', area: 'Coblong, Bandung', stock: 8, contents: ['2 croissant', '2 roti sourdough', '2 pastry pilihan'], description: 'Paket kejutan berisi aneka roti dan pastry yang dipanggang hari ini. Jenis roti dapat berbeda sesuai surplus yang tersedia.' },
  { ...deals[1], id: 'sayur-pilihan', area: 'Sukajadi, Bandung', stock: 5, contents: ['Wortel', 'Sawi hijau', 'Tomat', 'Sayuran musiman'], description: 'Kotak sayuran segar pilihan dengan bentuk yang mungkin tidak sempurna, tetapi tetap berkualitas dan layak dikonsumsi.' },
  { ...deals[2], id: 'bento-komplit', area: 'Tebet, Jakarta Selatan', stock: 4, contents: ['Nasi', 'Lauk utama', '2 jenis sayur', 'Sambal'], description: 'Bento lengkap dari menu makan siang hari ini. Lauk menyesuaikan pilihan dapur dan dikemas hangat menjelang waktu pengambilan.' },
  { ...deals[0], id: 'roti-gandum', shop: 'Roti Pagi', title: 'Paket Roti Gandum', area: 'Menteng, Jakarta Pusat', price: 'Rp20.000', old: 'Rp40.000', discount: 'HEMAT 50%', stock: 7, contents: ['4 roti gandum', '2 roti isi pilihan'], description: 'Pilihan roti gandum lembut yang dibuat pagi ini, cocok untuk sarapan esok hari atau camilan keluarga.' },
  { ...deals[1], id: 'sayur-sop', shop: 'Pasar Kebun', title: 'Paket Sayur Sop', area: 'Wonokromo, Surabaya', price: 'Rp15.000', old: 'Rp30.000', discount: 'HEMAT 50%', stock: 10, contents: ['Wortel', 'Kentang', 'Kol', 'Daun bawang'], description: 'Bahan sayur sop praktis dalam satu paket. Sudah dipilih dari stok segar yang perlu segera dinikmati.' },
  { ...deals[2], id: 'nasi-ayam', shop: 'Dapur Taman', title: 'Paket Nasi Ayam', area: 'Gubeng, Surabaya', price: 'Rp22.000', old: 'Rp44.000', discount: 'HEMAT 50%', stock: 3, contents: ['Nasi putih', 'Ayam bumbu', 'Sayur tumis', 'Sambal'], description: 'Satu porsi nasi ayam rumahan lengkap dengan sayur dan sambal. Disiapkan pada hari yang sama dan siap diambil sore ini.' },
]

const recipes = [
  { id: 'nasi-goreng-sayur', title: 'Nasi goreng sayur', time: 15, servings: 2, difficulty: 'Mudah', ingredients: [['Nasi', '1 mangkuk'], ['Telur', '1 butir'], ['Wortel', '½ buah'], ['Kecap manis', '1 sdm'], ['Bawang putih', '1 siung']], steps: ['Cincang halus bawang putih dan potong wortel menjadi dadu kecil.', 'Panaskan sedikit minyak, tumis bawang putih sampai harum lalu masukkan wortel.', 'Sisihkan sayuran ke tepi wajan, pecahkan telur dan buat orak-arik.', 'Masukkan nasi dan kecap manis. Aduk dengan api besar hingga panas merata.', 'Koreksi rasa, lalu sajikan selagi hangat.'] },
  { id: 'roti-panggang-pisang', title: 'Roti panggang pisang', time: 10, servings: 1, difficulty: 'Mudah', ingredients: [['Roti', '2 lembar'], ['Pisang', '1 buah'], ['Margarin', '1 sdt'], ['Kayu manis', 'Sejumput']], steps: ['Lumatkan pisang dengan garpu sampai lembut.', 'Oleskan pisang pada satu lembar roti dan taburi sedikit kayu manis.', 'Tutup dengan lembar roti lainnya, lalu olesi bagian luar dengan margarin.', 'Panggang di wajan dengan api kecil selama 2–3 menit setiap sisi.', 'Potong menjadi dua dan sajikan hangat.'] },
  { id: 'perkedel-tahu-wortel', title: 'Perkedel tahu wortel', time: 25, servings: 3, difficulty: 'Mudah', ingredients: [['Tahu', '200 g'], ['Wortel', '½ buah'], ['Telur', '1 butir'], ['Daun bawang', '1 batang'], ['Garam', '½ sdt']], steps: ['Tiriskan tahu lalu hancurkan hingga tidak ada potongan besar.', 'Parut wortel dan iris tipis daun bawang.', 'Campur tahu, wortel, daun bawang, telur, dan garam hingga rata.', 'Bentuk adonan menjadi bulatan pipih berukuran seragam.', 'Goreng dengan api sedang sampai kedua sisinya keemasan, lalu tiriskan.'] },
  { id: 'sup-ayam-bayam', title: 'Sup ayam bayam', time: 30, servings: 3, difficulty: 'Sedang', ingredients: [['Ayam', '150 g'], ['Bayam', '1 genggam'], ['Wortel', '1 buah'], ['Kaldu', '700 ml'], ['Bawang putih', '2 siung']], steps: ['Potong ayam dan wortel sesuai ukuran sekali makan.', 'Tumis bawang putih sampai harum, lalu masukkan potongan ayam.', 'Tuang kaldu dan rebus selama 15 menit hingga ayam matang.', 'Masukkan wortel dan masak kembali sampai cukup empuk.', 'Tambahkan bayam di menit terakhir, koreksi rasa, lalu matikan api.'] },
  { id: 'omelet-bayam', title: 'Omelet bayam', time: 12, servings: 1, difficulty: 'Mudah', ingredients: [['Telur', '2 butir'], ['Bayam', '1 genggam'], ['Bawang bombai', '2 sdm'], ['Garam', 'Sejumput']], steps: ['Cuci bayam, tiriskan, lalu cincang kasar bersama bawang bombai.', 'Kocok telur dengan garam sampai tercampur rata.', 'Tumis bawang dan bayam selama satu menit hingga sedikit layu.', 'Tuang telur, masak dengan api kecil sampai bagian bawah kokoh.', 'Lipat omelet dan masak sebentar sampai matang sempurna.'] },
  { id: 'puding-roti-pisang', title: 'Puding roti pisang', time: 30, servings: 4, difficulty: 'Sedang', ingredients: [['Roti', '3 lembar'], ['Pisang', '1 buah'], ['Telur', '1 butir'], ['Susu', '150 ml'], ['Gula', '1 sdm']], steps: ['Panaskan oven pada suhu 180°C dan siapkan loyang kecil.', 'Potong roti dan pisang, lalu susun di dalam loyang.', 'Kocok telur, susu, dan gula sampai gula larut.', 'Tuangkan campuran susu ke atas roti dan diamkan selama 5 menit.', 'Panggang 20 menit sampai bagian tengah set dan permukaan keemasan.'] },
]
const ingredientOptions = [...new Set(recipes.flatMap((recipe) => recipe.ingredients.map(([name]) => name)))].sort((a, b) => a.localeCompare(b, 'id'))
const surplusLink = (area: string) => area.trim() ? `#surplus?${new URLSearchParams({ wilayah: area.trim() })}` : '#surplus'
const detailLink = (id: string) => `#detail-makanan?${new URLSearchParams({ id })}`
const recipeDetailLink = (id: string) => `#detail-resep?${new URLSearchParams({ id })}`
const normalizeArea = (value: string) => value.toLowerCase().replace(/[^\p{L}\p{N}]+/gu, ' ').trim()
const catalogFocus = 'focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary-dark'

function ConsumerCatalog({ recipePage, area }: { recipePage: boolean; area: string }) {
  const [selected, setSelected] = useState<string[]>([])
  const [query, setQuery] = useState(area)
  const words = normalizeArea(area).split(' ').filter(Boolean)
  const offers = catalog.filter((deal) => words.every((word) => normalizeArea(deal.area).includes(word)))
  const matchingRecipes = recipes.filter((recipe) => selected.every((name) => recipe.ingredients.some(([ingredient]) => ingredient === name)))
  const count = recipePage ? matchingRecipes.length : offers.length

  return <main id="catalog-main" tabIndex={-1}>
    <section className="bg-primary-light">
      <div className="mx-auto max-w-[1240px] px-6 py-12 md:py-16">
        <span className="kicker">{recipePage ? 'MASAK TANPA SISA' : 'BELANJA LEBIH HEMAT'} · DATA CONTOH</span>
        <h1 className="text-4xl font-bold md:text-5xl">{recipePage ? 'Katalog Resep' : 'Surplus Makanan'}</h1>
        <p className="max-w-xl text-base text-[#475149]">{recipePage ? 'Pilih bahan yang sudah ada di dapur. Kami akan menampilkan resep yang memakai semua bahan pilihanmu.' : 'Temukan paket makanan dari toko lokal. Cari berdasarkan kota atau kecamatan, misalnya Bandung, Tebet, atau Surabaya.'}</p>
        {!recipePage && <form className="search-box" onSubmit={(event) => { event.preventDefault(); window.location.hash = surplusLink(query) }}>
          <Icon name="location" />
          <input aria-label="Kota atau kecamatan" className={`min-h-11 ${catalogFocus}`} value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Cari kota atau kecamatan" />
          <button className={`button button-primary min-h-11 ${catalogFocus}`} type="submit">Cari wilayah</button>
        </form>}
      </div>
    </section>
    <section className="mx-auto min-h-[45vh] max-w-[1240px] px-6 py-9">
      {recipePage && <fieldset className="mb-7"><legend className="mb-3 font-semibold">Filter berdasarkan bahan</legend>
        <div className="flex flex-wrap gap-2">
          <button type="button" aria-pressed={!selected.length} className={`button ${selected.length ? 'button-ghost' : 'button-primary'} min-h-11 ${catalogFocus}`} onClick={() => setSelected([])}>Semua bahan</button>
          {ingredientOptions.map((name) => <button key={name} type="button" aria-pressed={selected.includes(name)} className={`button ${selected.includes(name) ? 'button-primary' : 'button-ghost'} min-h-11 ${catalogFocus}`} onClick={() => setSelected((current) => current.includes(name) ? current.filter((entry) => entry !== name) : [...current, name])}>{name}</button>)}
        </div>
      </fieldset>}
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <h2 className="break-all text-xl font-bold" aria-live="polite">{count} {recipePage ? 'resep' : 'paket surplus'}{!recipePage && area ? ` · ${area}` : ''}</h2>
        {!recipePage && area && <a className={`button button-ghost min-h-11 ${catalogFocus}`} href="#surplus">Semua wilayah</a>}
      </div>
      {!count && <div className="rounded-xl bg-primary-light p-6"><p>{recipePage ? 'Belum ada resep yang memakai semua bahan pilihanmu. Coba kurangi bahan yang dipilih.' : 'Belum ada paket contoh di wilayah ini. Coba kota atau kecamatan lain, atau lihat semua wilayah.'}</p></div>}
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {recipePage ? matchingRecipes.map((recipe) => <article key={recipe.id} className="deal-card">
          <a className={`block h-full text-inherit no-underline ${catalogFocus}`} href={recipeDetailLink(recipe.id)} aria-label={`Lihat resep ${recipe.title}`}>
            <div className="flex h-28 items-center justify-between bg-primary-light px-6 text-primary-dark"><Icon name="leaf" size={44} /><span className="flex items-center gap-2 text-sm font-semibold"><Icon name="clock" size={16} /> {recipe.time} menit</span></div>
            <div className="p-5"><h3 className="text-lg font-bold">{recipe.title}</h3>
              <p className="mt-2 text-sm text-[#475149]">{recipe.ingredients.slice(0, 4).map(([name]) => name).join(' · ')}</p>
              <div className="mt-4 flex items-center justify-between gap-3 border-t border-[#e4e9e4] pt-3 text-sm">
                <span className="text-[#68716a]">{recipe.servings} porsi · {recipe.difficulty}</span>
                <strong className="flex items-center gap-1 text-primary-dark">Lihat resep <Icon name="arrow" size={15} /></strong>
              </div>
            </div>
          </a>
        </article>) : offers.map((deal) => <article key={deal.id} className="deal-card">
          <a className={`block h-full text-inherit no-underline ${catalogFocus}`} href={detailLink(deal.id)} aria-label={`Lihat detail ${deal.title} dari ${deal.shop}`}>
            <div className="deal-image grid place-items-center bg-primary-light text-primary-dark">
              <Icon name="bag" size={42} />
              <img className="absolute inset-0" src={deal.image} alt="" loading="lazy" onError={(event) => { event.currentTarget.hidden = true; event.currentTarget.style.display = 'none' }} />
              <span className="discount-badge text-xs!">{deal.discount}</span>
            </div>
            <div className="p-5">
              <p className="text-sm font-semibold text-primary-dark">{deal.shop}</p>
              <h3 className="my-2 text-lg font-bold">{deal.title}</h3>
              <p className="flex items-center gap-2 text-sm text-[#475149]"><Icon name="location" size={16} /> {deal.area}</p>
              <div className="mt-3 flex flex-wrap items-baseline gap-2"><strong className="text-lg text-primary-dark">{deal.price}</strong><s className="text-sm text-[#475149]">{deal.old}</s></div>
              <div className="mt-3 flex items-center justify-between gap-3 border-t border-[#e4e9e4] pt-3 text-sm">
                <span className="flex items-center gap-2"><Icon name="clock" size={16} /> {deal.time}</span>
                <strong className="flex items-center gap-1 text-primary-dark">Detail <Icon name="arrow" size={15} /></strong>
              </div>
            </div>
          </a>
        </article>)}
      </div>
    </section>
  </main>
}

function RecipeDetail({ id }: { id: string }) {
  const recipe = recipes.find((item) => item.id === id)
  const [checkedIngredients, setCheckedIngredients] = useState<string[]>([])
  const [completedSteps, setCompletedSteps] = useState<number[]>([])

  if (!recipe) return <main id="catalog-main" tabIndex={-1} className="mx-auto min-h-[60vh] max-w-[1240px] px-6 py-16">
    <span className="kicker">RESEP TIDAK DITEMUKAN</span>
    <h1 className="text-3xl font-bold">Resep ini tidak tersedia.</h1>
    <p className="mb-7 text-[#475149]">Resep mungkin telah diperbarui atau dihapus dari katalog.</p>
    <a className={`button button-primary ${catalogFocus}`} href="#resep">Kembali ke Katalog Resep</a>
  </main>

  return <main id="catalog-main" tabIndex={-1} className="bg-[#f7faf7]">
    <section className="bg-primary-light">
      <div className="mx-auto max-w-[1240px] px-6 py-8 md:py-12">
        <a className={`mb-5 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-primary-dark no-underline ${catalogFocus}`} href="#resep">
          <span className="rotate-180"><Icon name="arrow" size={17} /></span> Kembali ke Katalog Resep
        </a>
        <div className="grid items-center gap-7 md:grid-cols-[1fr_auto]">
          <div>
            <span className="kicker">RESEP ANTI SISA</span>
            <h1 className="text-4xl font-bold md:text-5xl" style={{ maxWidth: '760px' }}>{recipe.title}</h1>
            <p className="max-w-2xl text-base leading-7 text-[#475149]">Ubah bahan sederhana yang tersedia di dapur menjadi hidangan lezat. Ikuti setiap langkah secara berurutan untuk hasil terbaik.</p>
          </div>
          <div className="grid h-36 w-36 place-items-center rounded-full border-8 border-white bg-primary text-white shadow-[0_12px_30px_rgba(31,74,34,.16)]">
            <Icon name="leaf" size={54} />
          </div>
        </div>
        <div className="mt-7 grid max-w-2xl grid-cols-3 gap-3">
          {[{ icon: 'clock' as const, label: 'Durasi', value: `${recipe.time} menit` }, { icon: 'users' as const, label: 'Porsi', value: `${recipe.servings} porsi` }, { icon: 'check' as const, label: 'Tingkat', value: recipe.difficulty }].map((item) =>
            <div className="rounded-xl bg-white p-4" key={item.label}><span className="text-primary"><Icon name={item.icon} size={19} /></span><small className="mt-2 block text-xs text-[#68716a]">{item.label}</small><strong className="mt-1 block text-sm">{item.value}</strong></div>
          )}
        </div>
      </div>
    </section>

    <div className="mx-auto grid max-w-[1240px] items-start gap-6 px-6 py-10 lg:grid-cols-[.72fr_1.28fr]">
      <aside className="rounded-2xl border border-[#e4e9e4] bg-white p-6 lg:sticky lg:top-6">
        <div className="mb-5 flex items-start justify-between gap-4">
          <div><span className="kicker">PERSIAPAN</span><h2 className="mt-1 text-2xl font-bold">Bahan-bahan</h2></div>
          <span className="rounded-full bg-primary-light px-3 py-1 text-xs font-bold text-primary-dark">{checkedIngredients.length}/{recipe.ingredients.length}</span>
        </div>
        <ul className="grid gap-2">
          {recipe.ingredients.map(([name, quantity]) => {
            const checked = checkedIngredients.includes(name)
            return <li key={name}>
              <label className={`flex min-h-14 cursor-pointer items-center gap-3 rounded-xl border p-3 transition-colors ${checked ? 'border-[#b8d6ba] bg-primary-light' : 'border-[#e4e9e4] bg-white'}`}>
                <input className="h-5 w-5 accent-primary" type="checkbox" checked={checked} onChange={() => setCheckedIngredients((current) => checked ? current.filter((item) => item !== name) : [...current, name])} />
                <span className="flex-1 text-sm font-semibold">{name}</span><span className="text-sm text-[#68716a]">{quantity}</span>
              </label>
            </li>
          })}
        </ul>
        <p className="mt-5 rounded-xl bg-[#fff8e7] p-4 text-xs leading-5 text-[#6d5214]">Bumbu dasar seperti minyak, garam, dan merica dapat disesuaikan dengan selera jika tidak disebutkan khusus.</p>
      </aside>

      <section className="rounded-2xl border border-[#e4e9e4] bg-white p-6 md:p-8">
        <span className="kicker">CARA MEMBUAT</span>
        <div className="mb-7 mt-1 flex items-center justify-between gap-4">
          <h2 className="text-2xl font-bold">Langkah memasak</h2>
          <span className="text-sm text-[#68716a]" aria-live="polite">{completedSteps.length} dari {recipe.steps.length} selesai</span>
        </div>
        <ol className="grid gap-4">
          {recipe.steps.map((step, index) => {
            const completed = completedSteps.includes(index)
            return <li className={`grid grid-cols-[auto_1fr] gap-4 rounded-xl border p-4 md:p-5 ${completed ? 'border-[#b8d6ba] bg-[#f2faf2]' : 'border-[#e4e9e4]'}`} key={step}>
              <span className={`grid h-10 w-10 place-items-center rounded-full font-bold ${completed ? 'bg-primary text-white' : 'bg-primary-light text-primary-dark'}`}>{completed ? <Icon name="check" size={19} /> : index + 1}</span>
              <div><p className={`leading-7 ${completed ? 'text-[#68716a] line-through' : 'text-ink'}`}>{step}</p>
                <button type="button" className={`mt-3 min-h-11 text-sm font-bold text-primary-dark ${catalogFocus}`} onClick={() => setCompletedSteps((current) => completed ? current.filter((item) => item !== index) : [...current, index])}>{completed ? 'Tandai belum selesai' : 'Tandai selesai'}</button>
              </div>
            </li>
          })}
        </ol>
        {completedSteps.length === recipe.steps.length && <div className="mt-6 flex items-center gap-3 rounded-xl bg-primary-light p-5 text-primary-dark" role="status"><span className="grid h-10 w-10 place-items-center rounded-full bg-primary text-white"><Icon name="check" /></span><div><strong className="block">Masakanmu siap disajikan.</strong><p className="mt-1 text-sm">Terima kasih sudah mengolah bahan makanan tanpa sisa.</p></div></div>}
      </section>
    </div>
  </main>
}

function FoodDetail({ id }: { id: string }) {
  const deal = catalog.find((item) => item.id === id)
  const [quantity, setQuantity] = useState(1)
  const [message, setMessage] = useState('')

  if (!deal) return <main id="catalog-main" tabIndex={-1} className="mx-auto min-h-[60vh] max-w-[1240px] px-6 py-16">
    <span className="kicker">PAKET TIDAK DITEMUKAN</span>
    <h1 className="text-3xl font-bold">Makanan ini sudah tidak tersedia.</h1>
    <p className="mb-7 text-[#475149]">Paket mungkin sudah habis atau telah dihapus oleh mitra.</p>
    <a className={`button button-primary ${catalogFocus}`} href="#surplus">Lihat surplus lainnya</a>
  </main>

  return <main id="catalog-main" tabIndex={-1} className="bg-[#f7faf7]">
    <div className="mx-auto max-w-[1240px] px-6 py-8 md:py-12">
      <a className={`mb-6 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-primary-dark no-underline ${catalogFocus}`} href="#surplus">
        <span className="rotate-180"><Icon name="arrow" size={17} /></span> Kembali ke Surplus Makanan
      </a>
      <div className="grid items-start gap-8 lg:grid-cols-[1.12fr_.88fr]">
        <section className="overflow-hidden rounded-2xl border border-[#e4e9e4] bg-white">
          <div className="relative grid aspect-4/3 place-items-center bg-primary-light text-primary-dark">
            <Icon name="bag" size={64} />
            <img className="absolute inset-0 h-full w-full object-cover" src={deal.image} alt={deal.title} onError={(event) => { event.currentTarget.hidden = true; event.currentTarget.style.display = 'none' }} />
            <span className="absolute left-5 top-5 rounded-md bg-[#ffd76b] px-3 py-2 text-xs font-bold text-[#5d3b00]">{deal.discount}</span>
          </div>
          <div className="grid gap-4 p-5 sm:grid-cols-3">
            {[
              { icon: 'clock' as const, label: 'Waktu ambil', value: deal.time.replace('Ambil ', '') },
              { icon: 'location' as const, label: 'Lokasi', value: deal.area },
              { icon: 'box' as const, label: 'Ketersediaan', value: `${deal.stock} paket tersisa` },
            ].map((item) => <div className="flex gap-3 rounded-xl bg-[#f7faf7] p-4" key={item.label}>
              <span className="text-primary"><Icon name={item.icon} size={20} /></span>
              <p><small className="block text-xs text-[#68716a]">{item.label}</small><strong className="mt-1 block text-sm">{item.value}</strong></p>
            </div>)}
          </div>
        </section>

        <aside className="rounded-2xl border border-[#e4e9e4] bg-white p-6 shadow-[0_12px_35px_rgba(31,74,34,.08)] md:p-8">
          <p className="mb-2 flex items-center gap-2 text-sm font-bold text-primary"><Icon name="shop" size={18} /> {deal.shop}</p>
          <h1 className="text-3xl font-bold leading-tight md:text-4xl" style={{ margin: 0, maxWidth: 'none' }}>{deal.title}</h1>
          <div className="my-5 flex items-baseline gap-3"><strong className="text-3xl text-primary-dark">{deal.price}</strong><s className="text-base text-[#68716a]">{deal.old}</s><span className="rounded bg-[#fff3d4] px-2 py-1 text-xs font-bold text-[#855b08]">per paket</span></div>
          <p className="text-base leading-7 text-[#475149]">{deal.description}</p>

          <section className="my-6 border-y border-[#e4e9e4] py-5">
            <h2 className="mb-3 text-lg font-bold">Perkiraan isi paket</h2>
            <ul className="grid gap-2 sm:grid-cols-2">
              {deal.contents.map((item) => <li className="flex items-center gap-2 text-sm" key={item}><span className="grid h-5 w-5 place-items-center rounded-full bg-primary-light text-primary-dark"><Icon name="check" size={13} /></span>{item}</li>)}
            </ul>
            <p className="mt-4 text-xs leading-5 text-[#68716a]">Isi dapat berubah mengikuti surplus harian. Tanyakan alergi atau kebutuhan khusus langsung kepada mitra sebelum mengambil pesanan.</p>
          </section>

          <div className="mb-4 flex items-center justify-between gap-4">
            <div><strong className="block text-sm">Jumlah paket</strong><small className="text-xs text-[#68716a]">Maksimal {Math.min(deal.stock, 4)} paket</small></div>
            <div className="flex items-center overflow-hidden rounded-lg border border-[#cfe0d0]">
              <button className={`grid min-h-11 min-w-11 place-items-center text-xl text-primary-dark ${catalogFocus}`} onClick={() => setQuantity((value) => Math.max(1, value - 1))} aria-label="Kurangi jumlah">−</button>
              <output className="min-w-10 text-center font-bold" aria-live="polite">{quantity}</output>
              <button className={`grid min-h-11 min-w-11 place-items-center text-xl text-primary-dark ${catalogFocus}`} onClick={() => setQuantity((value) => Math.min(Math.min(deal.stock, 4), value + 1))} aria-label="Tambah jumlah">+</button>
            </div>
          </div>
          <button className={`button button-primary w-full ${catalogFocus}`} onClick={() => setMessage(`${quantity} paket ${deal.title} siap dilanjutkan ke proses pemesanan.`)}>Pesan {quantity} paket</button>
          {message && <p className="mt-3 rounded-lg bg-primary-light p-3 text-sm font-semibold text-primary-dark" role="status">{message}</p>}
          <p className="mt-4 flex items-start gap-2 text-xs leading-5 text-[#68716a]"><Icon name="clock" size={16} /> Pesanan harus diambil pada waktu yang tertera. Pembayaran dan konfirmasi pesanan belum terhubung karena aplikasi masih berupa frontend.</p>
        </aside>
      </div>

      <section className="mt-8 grid gap-5 md:grid-cols-2">
        <article className="rounded-2xl border border-[#e4e9e4] bg-white p-6">
          <span className="metric-icon green"><Icon name="shop" /></span>
          <h2 className="mb-2 mt-4 text-xl font-bold">Tentang {deal.shop}</h2>
          <p className="text-sm leading-6 text-[#475149]">Mitra Food Saver terverifikasi di {deal.area}. Paket disiapkan sesuai standar kebersihan toko dan hanya berisi makanan yang masih layak dikonsumsi.</p>
        </article>
        <article className="rounded-2xl border border-[#e4e9e4] bg-white p-6">
          <span className="metric-icon green"><Icon name="leaf" /></span>
          <h2 className="mb-2 mt-4 text-xl font-bold">Dampak pesananmu</h2>
          <p className="text-sm leading-6 text-[#475149]">Dengan menyelamatkan satu paket ini, kamu membantu mengurangi makanan terbuang sekaligus mendukung usaha lokal di sekitarmu.</p>
        </article>
      </section>
    </div>
  </main>
}

export default function App() {
  const getPage = () => window.location.hash || '#beranda'
  const [page, setPage] = useState(getPage)
  const [menuOpen, setMenuOpen] = useState(false)
  const [location, setLocation] = useState('')
  const [notice, setNotice] = useState('')
  const [path, search] = page.split('?')
  const area = new URLSearchParams(search).get('wilayah') || ''
  const isCatalog = path === '#surplus' || path === '#resep' || path === '#detail-makanan' || path === '#detail-resep'
  const activeNavPath = path === '#detail-makanan' ? '#surplus' : path === '#detail-resep' ? '#resep' : path

  useEffect(() => {
    const handleHash = () => { setPage(getPage()); setMenuOpen(false) }
    window.addEventListener('hashchange', handleHash)
    return () => window.removeEventListener('hashchange', handleHash)
  }, [])

  useEffect(() => {
    if (isCatalog) document.getElementById('catalog-main')?.focus()
    else if (path === '#mitra') document.getElementById(path.slice(1))?.scrollIntoView()
  }, [page, isCatalog, path])

  function submitSearch(event: FormEvent) {
    event.preventDefault()
    if (!location.trim()) {
      setNotice('Masukkan lokasi untuk mulai mencari.')
      return
    }
    setNotice('')
    window.location.hash = surplusLink(location)
  }

  if (page === '#login') return <LoginPage />
  if (page.startsWith('#signup')) return <SignUpPage />
  if (['#mitra-dashboard', '#surplus-mitra', '#pesanan-mitra', '#dampak-mitra', '#profil-mitra'].includes(path)) return <PartnerDashboard route={path} />

  return (
    <div className="app-shell">
      <header className="site-header">
        <a className="brand" href="#beranda" aria-label="Food Saver, kembali ke beranda">
          <span className="brand-mark"><Icon name="leaf" size={22} /></span>
          <span>Food<span>Saver</span></span>
        </a>
        <nav className={menuOpen ? 'main-nav open' : 'main-nav'} aria-label="Navigasi utama">
          {[['#beranda', 'Beranda'], ['#surplus', 'Surplus Makanan'], ['#resep', 'Katalog Resep'], ['#mitra', 'Untuk Toko']].map(([href, label]) => <a key={href} className={`${activeNavPath === href ? 'active' : ''} ${catalogFocus}`} aria-current={activeNavPath === href ? 'page' : undefined} href={href}>{label}</a>)}
        </nav>
        <div className="header-actions">
          <a className="button button-ghost" href="#login">Masuk</a>
          <a className="button button-primary" href="#signup">Daftar</a>
        </div>
        <button className="menu-button" aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? 'Tutup menu' : 'Buka menu'}>
          <Icon name={menuOpen ? 'x' : 'menu'} />
        </button>
      </header>

      {isCatalog ? path === '#detail-makanan'
        ? <FoodDetail key={page} id={new URLSearchParams(search).get('id') || ''} />
        : path === '#detail-resep'
          ? <RecipeDetail key={page} id={new URLSearchParams(search).get('id') || ''} />
          : <ConsumerCatalog key={page} recipePage={path === '#resep'} area={area} />
        : <main>
        <section className="hero" id="beranda">
          <div className="hero-content">
            <div className="eyebrow"><Icon name="leaf" size={16} /> Selamatkan makanan, selamatkan bumi</div>
            <h1>Makanan baik tak seharusnya <span>terbuang.</span></h1>
            <p className="hero-copy">Temukan makanan surplus berkualitas dari toko lokal dengan harga lebih hemat. Setiap pesananmu membawa perubahan nyata.</p>
            <form className="search-box" onSubmit={submitSearch}>
              <Icon name="location" />
              <input aria-label="Lokasi pencarian" value={location} onChange={(event) => setLocation(event.target.value)} placeholder="Masukkan kecamatan atau kota" />
              <button className="button button-primary" type="submit"><Icon name="search" size={18} /> Cari makanan</button>
            </form>
            {notice && <p className="search-notice" role="status">{notice}</p>}
            <div className="hero-trust">
              <div className="avatars"><span>R</span><span>A</span><span>D</span></div>
              <p><strong>12.000+ penyelamat</strong><br />sudah bergabung bersama kami</p>
            </div>
          </div>
          <div className="hero-visual">
            <div className="image-frame"><img src={marketPhoto} alt="Sayur segar di pasar lokal" /></div>
            <div className="floating-card saved-card">
              <span className="float-icon"><Icon name="check" /></span>
              <div><strong>1,2 ton</strong><small>Makanan terselamatkan hari ini</small></div>
            </div>
            <div className="floating-card rating-card">
              <span>4.9</span>
              <div><strong>Dipercaya komunitas</strong><small>2.400+ ulasan positif</small></div>
            </div>
          </div>
        </section>

        <section className="section deals-section">
          <div className="section-heading heading-row">
            <div><span className="kicker">DI SEKITARMU</span><h2>Surplus pilihan hari ini</h2><p>Makanan lezat dengan harga bersahabat, siap kamu selamatkan.</p></div>
            <a className="text-link" href="#surplus">Lihat semua <Icon name="arrow" size={18} /></a>
          </div>
          <div className="deal-grid">
            {deals.map((deal) => (
              <article className="deal-card" key={deal.title}>
                <a className={`block h-full text-inherit no-underline ${catalogFocus}`} href={detailLink(catalog.find((item) => item.title === deal.title)?.id || '')}>
                  <div className="deal-image">
                    <img src={deal.image} alt={deal.title} />
                    <span className="discount-badge">{deal.discount}</span>
                  </div>
                  <div className="deal-body">
                    <span className="shop-name">{deal.shop}</span>
                    <h3>{deal.title}</h3>
                    <div className="price-row"><strong>{deal.price}</strong><s>{deal.old}</s></div>
                    <div className="pickup"><Icon name="clock" size={17} /> {deal.time}</div>
                  </div>
                </a>
              </article>
            ))}
          </div>
        </section>

        <section className="section how-section">
          <div className="section-heading centered">
            <span className="kicker">MUDAH DAN BERDAMPAK</span>
            <h2>Tiga langkah untuk mulai menyelamatkan</h2>
            <p>Berbuat baik untuk bumi kini semudah memesan makanan favoritmu.</p>
          </div>
          <div className="steps-grid">
            {steps.map((step, index) => (
              <article className="step-card" key={step.number}>
                <span className="step-number">{step.number}</span>
                <div className="step-icon"><Icon name={step.icon} size={28} /></div>
                <h3>{step.title}</h3><p>{step.text}</p>
                {index < steps.length - 1 && <span className="step-arrow"><Icon name="arrow" /></span>}
              </article>
            ))}
          </div>
        </section>

        <section className="cta-section" id="mitra">
          <div><span className="kicker light">MULAI HARI INI</span><h2>Bersama, kita bisa kurangi makanan terbuang.</h2><p>Temukan surplus di dekatmu atau jadikan tokomu bagian dari perubahan.</p></div>
          <div className="cta-actions"><a className="button button-white" href="#surplus">Cari makanan</a><a className="button button-outline-light" href="#signup-mitra">Daftar sebagai mitra</a></div>
        </section>
      </main>}

      <footer>
        <div className="footer-brand">
          <a className="brand brand-light" href="#beranda"><span className="brand-mark"><Icon name="leaf" size={22} /></span><span>Food<span>Saver</span></span></a>
          <p>Menghubungkan makanan baik dengan orang yang tepat, demi bumi yang lebih sehat.</p>
        </div>
        <div className="footer-links"><strong>Jelajahi</strong><a href="#surplus">Surplus makanan</a><a href="#resep">Katalog resep</a></div>
        <div className="footer-links"><strong>Food Saver</strong><a href="#tentang">Tentang kami</a><a href="#mitra">Jadi mitra</a><a href="#bantuan">Pusat bantuan</a></div>
        <div className="footer-note"><Icon name="building" /><p><strong>Dibuat untuk Indonesia</strong>Gerakan kecil, dampak besar.</p></div>
        <div className="footer-bottom"><span>© 2025 Food Saver. Semua hak dilindungi.</span><span>Kebijakan Privasi · Syarat Penggunaan</span></div>
      </footer>
    </div>
  )
}
