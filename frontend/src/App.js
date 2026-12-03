import React, { useState, useEffect, lazy, Suspense } from 'react';
import { Routes, Route } from 'react-router-dom';
import './App.css';
import './performance.css';
import SleekLoader from './components/Loader';
import SEO from './components/SEO';
import ErrorBoundary from './components/ErrorBoundary';
import Lenis from '@studio-freight/lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

// Lazy load pages for better performance
const Header = lazy(() => import('./components/Header'));
const LightThemeHero = lazy(() => import('./components/HeroSection'));
const ProductsShowcase = lazy(() => import('./components/ProductsShowcase'));
const BrandsEcosystem = lazy(() => import('./components/BrandsEcosystem'));
const TechnologySection = lazy(() => import('./components/TechnologySection'));
const IndustriesSection = lazy(() => import('./components/IndustriesSection'));
const ContactSection = lazy(() => import('./components/ContactSection'));
const Footer = lazy(() => import('./components/Footer'));
const CanoBondPage = lazy(() => import('./pages/CanoBondPage'));
const CanoBondPlywoodPage = lazy(() => import('./pages/CanoBondPlywoodPage'));
const BlackberryPage = lazy(() => import('./pages/BlackberryPage'));
const QuroTuffPage = lazy(() => import('./pages/QuroTuffPage'));
const AboutPage = lazy(() => import('./pages/AboutPage'));
const ContactPage = lazy(() => import('./pages/ContactPage'));
const DistributorsPage = lazy(() => import('./pages/DistributorsPage'));
const SocialMediaFloat = lazy(() => import('./components/SocialMediaFloat'));
import { Toaster } from './components/ui/sonner';

// Admin imports (not lazy loaded for security)
import { AuthProvider } from './admin/context/AuthContext';
import ProtectedRoute from './admin/components/ProtectedRoute';
import AdminLogin from './admin/pages/AdminLogin';
import AdminLayout from './admin/components/AdminLayout';
import AdminDashboard from './admin/pages/AdminDashboard';
import ProductsManager from './admin/pages/ProductsManager';
import BrandsManager from './admin/pages/BrandsManager';
import CompanyManager from './admin/pages/CompanyManager';

function HomePage() {
  return (
    <>
      <Header />
      <main>
        <LightThemeHero />
        <ProductsShowcase />
        <BrandsEcosystem />
        <TechnologySection />
        <IndustriesSection />
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}

function App() {
  const [loading, setLoading] = useState(true);

  const handleLoadingComplete = () => {
    setLoading(false);
  };

  // Smooth wheel scrolling. Lenis is driven by GSAP's ticker so Lenis and
  // ScrollTrigger update in the same frame (no double rAF loops, no jitter).
  // Touch devices keep native scrolling, which is always the smoothest there.
  // Note: do NOT set `scroll-behavior: smooth` on <html> - it fights Lenis
  // and is the main cause of stuttery scrolling.
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return undefined;

    const lenis = new Lenis({
      lerp: 0.1, // frame-rate independent smoothing (feels consistent on 60Hz and 120Hz screens)
      smoothWheel: true,
      wheelMultiplier: 1,
      smoothTouch: false,
      syncTouch: false, // native momentum scrolling on phones/tablets
      touchMultiplier: 1,
      infinite: false,
    });

    lenis.on('scroll', ScrollTrigger.update);
    const tick = (time) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
  }, []);

  return (
    <ErrorBoundary>
      <AuthProvider>
        <div className="App">
          {loading && <SleekLoader onComplete={handleLoadingComplete} />}
          
          {!loading && (
            <>
              <Suspense fallback={<div className="min-h-screen flex items-center justify-center"><div className="text-xl">Loading...</div></div>}>
                <Routes>
                {/* Public Routes */}
                <Route path="/" element={<HomePage />} />
                <Route path="/canobond" element={<CanoBondPage />} />
                <Route path="/canobond-plywood" element={<CanoBondPlywoodPage />} />
                <Route path="/blackberry" element={<BlackberryPage />} />
                <Route path="/qurotuff" element={<QuroTuffPage />} />
                <Route path="/furniture" element={<QuroTuffPage />} />
                <Route path="/about" element={<AboutPage />} />
                <Route path="/contact" element={<ContactPage />} />
                <Route path="/distributors" element={<DistributorsPage />} />

                {/* Admin Routes */}
                <Route path="/admin/login" element={<AdminLogin />} />
                <Route
                  path="/admin"
                  element={
                    <ProtectedRoute>
                      <AdminLayout />
                    </ProtectedRoute>
                  }
                >
                  <Route path="dashboard" element={<AdminDashboard />} />
                  <Route path="products" element={<ProductsManager />} />
                  <Route path="brands" element={<BrandsManager />} />
                  <Route path="company" element={<CompanyManager />} />
                </Route>
              </Routes>
              <SocialMediaFloat />
            </Suspense>
            <Toaster />
          </>
        )}
      </div>
    </AuthProvider>
    </ErrorBoundary>
  );
}

export default App;
