import { useEffect } from 'react';
import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
  Outlet,
  useLocation,
} from 'react-router-dom';

// Komponen Navigasi Global Konsumen & Layout Mitra
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import PartnerLayout from './components/PartnerLayout';

// Halaman Sisi Konsumen & Autentikasi
import Home from './pages/consumer/Home';
import SurplusPage from './pages/consumer/SurplusPage';
import RecipeCatalog from './pages/consumer/RecipeCatalog';
import ForPartners from './pages/consumer/ForPartners';
import Login from './pages/consumer/Login';
import Register from './pages/consumer/Register';

// Halaman Sisi Mitra / Restoran
import Overview from './pages/partner/Overview';
import PartnerSurplus from './pages/partner/PartnerSurplus';
import PartnerOrders from './pages/partner/PartnerOrders';
import ImpactReport from './pages/partner/ImpactReport';
import RestaurantProfile from './pages/partner/RestaurantProfile';

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}

function ConsumerLayout() {
  return (
    <div className="min-h-screen flex flex-col bg-ivory text-gray-800">
      <Navbar />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Routes>
        {/* Rute Publik Sisi Konsumen (dengan Navbar & Footer) */}
        <Route element={<ConsumerLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/surplus" element={<SurplusPage />} />
          <Route path="/resep" element={<RecipeCatalog />} />
          <Route path="/untuk-toko" element={<ForPartners />} />
        </Route>

        {/* Rute Autentikasi (Split-Screen) */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* Rute Sisi Mitra / Restoran (dengan Sidebar & Top Bar PartnerLayout) */}
        <Route element={<PartnerLayout />}>
          <Route path="/mitra" element={<Overview />} />
          <Route path="/mitra/surplus" element={<PartnerSurplus />} />
          <Route path="/mitra/pesanan" element={<PartnerOrders />} />
          <Route path="/mitra/dampak" element={<ImpactReport />} />
          <Route path="/mitra/profil" element={<RestaurantProfile />} />
        </Route>

        {/* Fallback ke Beranda */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
