import React, { Suspense, lazy } from 'react';
import { Routes, Route, Navigate, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
const Chatbot = lazy(() => import('./components/Chatbot'));
import Home from './pages/Home';
const About = lazy(() => import('./pages/About'));
const Services = lazy(() => import('./pages/Services'));
const Products = lazy(() => import('./pages/Products'));
const Projects = lazy(() => import('./pages/Projects'));
const Media = lazy(() => import('./pages/Media'));
const Contact = lazy(() => import('./pages/Contact'));
const FindStation = lazy(() => import('./pages/FindStation'));
const Privacy = lazy(() => import('./pages/Privacy'));
const Terms = lazy(() => import('./pages/Terms'));
const NotFound = lazy(() => import('./pages/NotFound'));
const CityPage = lazy(() => import('./pages/CityPage'));
import { CITIES } from './seo/cities';
import { useEffect } from 'react';

// Scroll to top on route change
function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}

function App() {
  return (
    <>
      <ScrollToTop />
      <div className="overflow-x-clip">
        <a href="#main" className="sr-only z-[100] rounded-lg bg-white px-4 py-2 font-semibold text-primary focus:not-sr-only focus:fixed focus:left-4 focus:top-4">Skip to content</a>
        <Navbar />
        <main id="main" className="relative flex min-h-screen w-full flex-col pt-[72px] lg:pt-20">
          <Suspense fallback={<div className="min-h-[60vh]" aria-busy="true" />}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/index.html" element={<Navigate to="/" replace />} />
            <Route path="/about_us.html" element={<Navigate to="/about" replace />} />
            <Route path="/about" element={<About />} />
            <Route path="/services.html" element={<Navigate to="/services" replace />} />
            <Route path="/services" element={<Services />} />
            <Route path="/product.html" element={<Navigate to="/products" replace />} />
            <Route path="/products" element={<Products />} />
            <Route path="/projects" element={<Projects />} />
            <Route path="/media" element={<Media />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/find-station" element={<FindStation />} />
            <Route path="/privacy" element={<Privacy />} />
            <Route path="/terms" element={<Terms />} />
            {CITIES.map((c) => (
              <Route key={c.slug} path={`/solar-company-${c.slug}`} element={<CityPage slug={c.slug} />} />
            ))}
            <Route path="*" element={<NotFound />} />
          </Routes>
          </Suspense>
        </main>
        <Suspense fallback={null}>
          <Chatbot />
        </Suspense>
        <Footer />
      </div>
    </>
  );
}

export default App;
