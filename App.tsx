
import React, { Suspense, useEffect } from 'react';
import { HashRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Navigation from './components/Navigation';
import Footer from './components/Footer';
import Home from './pages/Home';
import { CarProvider } from './context/CarContext';
import { ThemeProvider } from './context/ThemeContext';

const RouteChangeListener = () => {
  const location = useLocation();
  useEffect(() => {
    if (!location.pathname.startsWith('/inventory') && !location.pathname.startsWith('/moto-inventory')) {
      sessionStorage.removeItem('inventoryFilters');
      sessionStorage.removeItem('motoInventoryFilters');
    }

    // Keep canonical URL updated cleanly (without query parameters)
    const canonicalUrl =
      location.pathname === '/'
        ? 'https://www.autoparcrolcris.ro/'
        : `https://www.autoparcrolcris.ro/#${location.pathname}`;
    const canonicalEl = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (canonicalEl) {
      canonicalEl.href = canonicalUrl;
    }
    const ogUrlEl = document.querySelector<HTMLMetaElement>('meta[property="og:url"]');
    if (ogUrlEl) {
      ogUrlEl.content = canonicalUrl;
    }

    // Track SPA route navigation in Google Analytics if user consented
    if (
      typeof window !== 'undefined' &&
      typeof window.gtag === 'function' &&
      !window['ga-disable-G-3PN5C8DRSF'] &&
      document.getElementById('ga-gtag-script')
    ) {
      window.gtag('config', 'G-3PN5C8DRSF', {
        page_path: location.pathname + location.search
      });
    }
  }, [location]);
  return null;
};

// Lazy loaded components
const Inventory = React.lazy(() => import('./pages/Inventory'));
const CarDetail = React.lazy(() => import('./pages/CarDetail'));
const Finance = React.lazy(() => import('./pages/Finance'));
const Services = React.lazy(() => import('./pages/Services'));
const About = React.lazy(() => import('./pages/About'));
const Contact = React.lazy(() => import('./pages/Contact'));
const Admin = React.lazy(() => import('./pages/Admin'));
const Auctions = React.lazy(() => import('./pages/Auctions'));
const PrivacyPolicy = React.lazy(() => import('./pages/PrivacyPolicy'));
const TermsAndConditions = React.lazy(() => import('./pages/TermsAndConditions'));
const CookiePolicy = React.lazy(() => import('./pages/CookiePolicy'));
const CookieBanner = React.lazy(() => import('./components/CookieBanner'));
const ChatBot = React.lazy(() => import('./components/ChatBot'));
const SeasonalEffects = React.lazy(() => import('./components/SeasonalEffects'));

const LoadingFallback = () => (
  <div className="flex items-center justify-center min-h-[50vh]">
    <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-gold-500"></div>
  </div>
);

const App: React.FC = () => {
  return (
    <CarProvider>
      <ThemeProvider>
        <Router>
          <RouteChangeListener />
          <div className="flex flex-col min-h-screen bg-gray-50 dark:bg-[#0a0a0a] text-gray-900 dark:text-gray-100 font-sans selection:bg-gold-500 selection:text-black transition-colors duration-300 relative">
            <Suspense fallback={null}>
              <SeasonalEffects />
            </Suspense>
            <Navigation />
            <main className="flex-grow z-10">
              <Suspense fallback={<LoadingFallback />}>
                <Routes>
                  <Route path="/" element={<Home />} />
                  <Route path="/inventory" element={<Inventory key="auto" pageType="auto" />} />
                  <Route path="/moto-inventory" element={<Inventory key="moto" pageType="moto" />} />
                  <Route path="/inventory/:id" element={<CarDetail />} />
                  <Route path="/moto-inventory/:id" element={<CarDetail />} />
                  <Route path="/auctions" element={<Auctions />} />
                  <Route path="/services" element={<Services />} />
                  <Route path="/finance" element={<Finance />} />
                  <Route path="/about" element={<About />} />
                  <Route path="/contact" element={<Contact />} />
                  <Route path="/admin" element={<Admin />} />
                  <Route path="/privacy-policy" element={<PrivacyPolicy />} />
                  <Route path="/terms-and-conditions" element={<TermsAndConditions />} />
                  <Route path="/cookie-policy" element={<CookiePolicy />} />
                </Routes>
              </Suspense>
            </main>
            <Footer />
            <Suspense fallback={null}>
              <ChatBot />
              <CookieBanner />
            </Suspense>
          </div>
        </Router>
      </ThemeProvider>
    </CarProvider>
  );
};

export default App;
