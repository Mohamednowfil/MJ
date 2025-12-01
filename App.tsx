import React, { useEffect, Suspense, lazy } from 'react';
import { MemoryRouter, Routes, Route, useLocation, useNavigate } from 'react-router-dom';
import Layout from './components/Layout';
import { Loader2 } from 'lucide-react';

// Eager load critical components
import Hero from './components/Hero';
import Stats from './components/Stats';
import AIChat from './components/AIChat';

// Lazy load heavy page components to improve initial load time
const WhyUs = lazy(() => import('./components/WhyUs'));
const WhyUsPage = lazy(() => import('./components/WhyUsPage'));
const Services = lazy(() => import('./components/Services'));
const Industry = lazy(() => import('./components/Industry'));
const IndustryDetail = lazy(() => import('./components/IndustryDetail'));
const Partners = lazy(() => import('./components/Partners'));
const About = lazy(() => import('./components/About'));
const Testimonials = lazy(() => import('./components/Testimonials'));
const TestimonialsPage = lazy(() => import('./components/TestimonialsPage'));
const Contact = lazy(() => import('./components/Contact'));
const ServiceDetail = lazy(() => import('./components/ServiceDetail'));

const ScrollToTop = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    try {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch (e) {
      // Ignore scroll errors in sandbox
    }
  }, [pathname]);

  return null;
};

// Loading Fallback Component
const PageLoader = () => (
  <div className="min-h-[60vh] flex items-center justify-center bg-gray-50">
    <div className="flex flex-col items-center gap-4">
      <Loader2 className="w-10 h-10 text-mj-500 animate-spin" />
      <p className="text-gray-500 font-bold tracking-widest text-sm uppercase">Loading MJ Global...</p>
    </div>
  </div>
);

// Home Page Composition
const HomePage = () => {
  const navigate = useNavigate();
  return (
    <>
      <Hero />
      <Stats />
      <Suspense fallback={<div className="h-96" />}>
        <WhyUs />
        <Testimonials />
        <div className="bg-mj-50 py-24 text-center relative overflow-hidden">
          {/* Decorative background blobs */}
          <div className="absolute top-0 left-1/4 w-64 h-64 bg-mj-200/40 rounded-full mix-blend-multiply filter blur-3xl opacity-30"></div>
          <div className="absolute bottom-0 right-1/4 w-64 h-64 bg-navy-200/40 rounded-full mix-blend-multiply filter blur-3xl opacity-30"></div>
          
          <div className="container mx-auto px-6 relative z-10">
            <h2 className="text-4xl font-serif font-bold text-navy-900 mb-6">Ready to start your journey?</h2>
            <p className="text-xl text-gray-600 mb-10 max-w-2xl mx-auto">
              Whether you are a company looking for talent or a professional looking for training, we have the tailored solution for you.
            </p>
            <button 
              onClick={() => navigate('/contact')}
              className="inline-block px-10 py-4 bg-mj-600 text-white rounded-lg font-bold text-lg shadow-lg hover:bg-mj-700 hover:shadow-xl hover:-translate-y-1 transition-all cursor-pointer border-none"
            >
              Contact Us Today
            </button>
          </div>
        </div>
      </Suspense>
    </>
  );
};

const App = () => {
  return (
    <MemoryRouter>
      <ScrollToTop />
      <Layout>
        <Suspense fallback={<PageLoader />}>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/about" element={<About />} />
            <Route path="/why-us" element={<WhyUsPage />} />
            <Route path="/services" element={<Services />} />
            <Route path="/industries" element={<Industry />} />
            <Route path="/industries/:id" element={<IndustryDetail />} />
            <Route path="/partners" element={<Partners />} />
            <Route path="/testimonials" element={<TestimonialsPage />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/service/:id" element={<ServiceDetail />} />
          </Routes>
        </Suspense>
        <AIChat />
      </Layout>
    </MemoryRouter>
  );
};

export default App;