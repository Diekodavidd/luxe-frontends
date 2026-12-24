import React, { Suspense, lazy } from 'react';
import Loader from './components/Loader.jsx';
import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import PageTransition from './components/PageTransition.jsx';
import ScrollProgress from './components/ScrollProgress.jsx';
import ScrollManager from './components/ScrollManager.jsx';
import NotFound from './components/NotFound.jsx';
import InfoPage from './pages/InfoPage.jsx';
import ForgotPassword from './pages/ForgotPassword.jsx';
import LazyVideos from './components/LazyVideos.jsx';
import Motion from './components/Motion.jsx';
import BrandBackdrop from './components/BrandBackdrop.jsx';

const Home = lazy(() => import('./pages/Home.jsx'));
const Shop = lazy(() => import('./pages/Shop.jsx'));
const ChampagneCart = lazy(() => import('./pages/ChampagneCart.jsx'));
const LiveEngraving = lazy(() => import('./pages/LiveEngraving.jsx'));
const Contact = lazy(() => import('./pages/Contact.jsx'));
const ShippingReturns = lazy(() => import('./pages/ShippingReturns.jsx'));
const Gallery = lazy(() => import('./pages/Gallery.jsx'));
const SignIn = lazy(() => import('./pages/SignIn.jsx'));
const AccountHome = lazy(() => import('./pages/AccountHome.jsx'));
const AccountOrders = lazy(() => import('./pages/AccountOrders.jsx'));
const AccountOrderDetail = lazy(() => import('./pages/AccountOrderDetail.jsx'));
const AccountSettings = lazy(() => import('./pages/AccountSettings.jsx'));
const Cart = lazy(() => import('./pages/Cart.jsx'));
const CheckoutDetails = lazy(() => import('./pages/CheckoutDetails.jsx'));
const CheckoutPayment = lazy(() => import('./pages/CheckoutPayment.jsx'));
const CheckoutConfirmed = lazy(() => import('./pages/CheckoutConfirmed.jsx'));
const AdminLogin = lazy(() => import('./pages/AdminLogin.jsx'));
const AdminDashboard = lazy(() => import('./pages/AdminDashboard.jsx'));
const AdminOrders = lazy(() => import('./pages/AdminOrders.jsx'));
const AdminLiveEngraving = lazy(() => import('./pages/AdminLiveEngraving.jsx'));
const AdminChampagneCart = lazy(() => import('./pages/AdminChampagneCart.jsx'));
const AdminEnquiries = lazy(() => import('./pages/AdminEnquiries.jsx'));
const AdminProducts = lazy(() => import('./pages/AdminProducts.jsx'));

const engravingVideo = import.meta.env.VITE_ENGRAVING_VIDEO_URL || '/assets/video/engraving-table.mp4';
const reelVideo = import.meta.env.VITE_REEL_VIDEO_URL || '/assets/video/reel.mp4';
const champagneVideo = import.meta.env.VITE_CHAMPAGNE_VIDEO_URL || '';

function RequireAdmin({ children }) {
  let ok = false;
  try { ok = localStorage.getItem('lg_admin') === '1' && !!localStorage.getItem('lg_admin_token'); } catch { /* ignore */ }
  return ok ? children : <Navigate to="/admin/login" replace />;
}

const page = (el) => <PageTransition>{el}</PageTransition>;

export default function App() {
  const location = useLocation();
  return (
    <>
      <ScrollProgress />
      <ScrollManager />
      <Motion />
      {!location.pathname.startsWith('/admin') && <BrandBackdrop opacity={location.pathname === '/' && !(typeof window !== 'undefined' && window.matchMedia && window.matchMedia('(max-width: 700px)').matches) ? 0.12 : 0.22} />}
      <LazyVideos />
      <Suspense fallback={<Loader />}>
        <AnimatePresence mode="wait">
          <Routes location={location} key={location.pathname}>
            <Route path="/" element={page(<Home videoSrc={reelVideo} />)} />
            <Route path="/shop" element={page(<Shop />)} />
            <Route path="/champagne-cart" element={page(<ChampagneCart videoSrc={champagneVideo} />)} />
            <Route path="/live-engraving" element={page(<LiveEngraving videoSrc={engravingVideo} />)} />
            <Route path="/contact" element={page(<Contact />)} />
            <Route path="/shipping-policy" element={page(<ShippingReturns />)} />
            <Route path="/shipping-returns" element={<Navigate to="/shipping-policy" replace />} />
            <Route path="/gallery" element={page(<Gallery />)} />
            <Route path="/sign-in" element={page(<SignIn />)} />
            <Route path="/account" element={page(<AccountHome />)} />
            <Route path="/account/orders" element={page(<AccountOrders />)} />
            <Route path="/account/orders/detail" element={page(<AccountOrderDetail />)} />
            <Route path="/account/settings" element={page(<AccountSettings />)} />
            <Route path="/cart" element={page(<Cart />)} />
            <Route path="/checkout/details" element={page(<CheckoutDetails />)} />
            <Route path="/checkout/payment" element={page(<CheckoutPayment />)} />
            <Route path="/checkout/confirmed" element={page(<CheckoutConfirmed />)} />
            <Route path="/admin/login" element={page(<AdminLogin />)} />
            <Route path="/admin" element={<RequireAdmin>{page(<AdminDashboard />)}</RequireAdmin>} />
            <Route path="/admin/orders" element={<RequireAdmin>{page(<AdminOrders />)}</RequireAdmin>} />
            <Route path="/admin/live-engraving" element={<RequireAdmin>{page(<AdminLiveEngraving />)}</RequireAdmin>} />
            <Route path="/admin/champagne-cart" element={<RequireAdmin>{page(<AdminChampagneCart />)}</RequireAdmin>} />
            <Route path="/admin/enquiries" element={<RequireAdmin>{page(<AdminEnquiries />)}</RequireAdmin>} />
            <Route path="/admin/products" element={<RequireAdmin>{page(<AdminProducts />)}</RequireAdmin>} />
            <Route path="/faq" element={page(<InfoPage kind="faq" />)} />
            <Route path="/privacy" element={page(<InfoPage kind="privacy" />)} />
            <Route path="/terms" element={page(<InfoPage kind="terms" />)} />
            <Route path="/forgot-password" element={page(<ForgotPassword />)} />
            <Route path="*" element={page(<NotFound />)} />
          </Routes>
        </AnimatePresence>
      </Suspense>
    </>
  );
}
