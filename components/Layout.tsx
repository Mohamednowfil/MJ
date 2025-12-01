import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Menu, X, Facebook, Twitter, Linkedin, Instagram, Phone, Mail, MapPin, MessageCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { COMPANY_NAME } from '../constants';
import Logo from './Logo';

interface LayoutProps {
  children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location]);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [mobileMenuOpen]);

  const handleNav = (path: string) => {
    navigate(path);
    setMobileMenuOpen(false);
    try {
      window.scrollTo(0, 0);
    } catch (e) {
      // ignore
    }
  };

  const handleExternalLink = (url: string) => {
    try {
      window.open(url, '_blank');
    } catch (e) {
      console.error("Navigation blocked", e);
    }
  };

  const navLinks = [
    { name: 'Home', to: '/' },
    { name: 'About', to: '/about' },
    { name: 'Why Us', to: '/why-us' },
    { name: 'Services', to: '/services' },
    { name: 'Industries', to: '/industries' },
    { name: 'Partners', to: '/partners' },
    { name: 'Contact', to: '/contact' },
  ];

  // Social Links Configuration
  const socialLinks = [
    { icon: Facebook, url: 'https://www.facebook.com/share/p/1DQfgeCeEV/' },
    { icon: Twitter, url: 'https://x.com/mjglobal2025' },
    { icon: Linkedin, url: 'https://www.linkedin.com/in/m-j-global-together-a3873839a?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app' },
    { icon: Instagram, url: 'https://www.instagram.com/mj_global_together?igsh=MWRiZmR4bzI1Mnl3MQ==' }
  ];

  // Determine header appearance based on page and scroll state
  const isHome = location.pathname === '/';
  
  // Header background logic:
  // On Home: Transparent unless scrolled.
  // On Subpages: Always white/solid to ensure content readability.
  const headerBgClass = (isHome && !isScrolled && !mobileMenuOpen) 
    ? 'bg-transparent py-4' 
    : 'bg-white/95 backdrop-blur-md shadow-lg py-2';

  // Text color logic:
  // The Hero background is light/white, so text should always be dark (Navy/Green) when menu is closed.
  const isDarkText = !mobileMenuOpen;
  
  const textColorClass = isDarkText ? 'text-navy-900' : 'text-white';
  const navLinkColorClass = isDarkText ? 'text-navy-800 hover:text-mj-600' : 'text-white hover:text-mj-300';

  return (
    <div className="flex flex-col min-h-screen font-sans text-gray-800 bg-white selection:bg-mj-200">
      {/* Header */}
      <header
        className={`fixed top-0 w-full z-50 transition-all duration-300 ${headerBgClass}`}
      >
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 xl:px-12 max-w-[1440px] flex justify-between items-center h-16 sm:h-20">
          {/* Logo */}
          <button onClick={() => handleNav('/')} className="flex-shrink-0 flex items-center gap-3 group z-50 bg-transparent border-none cursor-pointer outline-none">
             <div className={`h-10 sm:h-12 lg:h-14 w-auto p-1 transition-all flex items-center`}>
                <Logo className="h-full w-auto drop-shadow-sm object-contain" />
             </div>
          </button>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-5 xl:gap-8">
            {navLinks.map((link) => (
              <button 
                key={link.name} 
                onClick={() => handleNav(link.to)}
                className={`font-medium text-xs xl:text-sm tracking-wider hover:scale-105 transition-all uppercase bg-transparent border-none cursor-pointer whitespace-nowrap ${navLinkColorClass}`}
              >
                {link.name}
              </button>
            ))}
          </nav>

          {/* Mobile Menu Button */}
          <button 
            className={`lg:hidden p-2 transition-colors z-50 ${mobileMenuOpen ? 'text-white' : 'text-mj-600 text-green-600'}`}
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
          >
            {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
            className="fixed inset-0 bg-navy-900 z-40 flex flex-col items-center justify-center space-y-8 lg:hidden"
          >
            <div className="absolute top-0 right-0 p-4">
              {/* Close button handled by the main toggle above, this is just spacing reserve */}
            </div>
            
            <div className="flex flex-col items-center gap-6 w-full">
              {navLinks.map((link, index) => (
                <motion.div
                  key={link.name}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <button
                    onClick={() => handleNav(link.to)}
                    className="text-white text-2xl sm:text-3xl font-serif font-bold hover:text-mj-400 transition-colors bg-transparent border-none cursor-pointer"
                  >
                    {link.name}
                  </button>
                </motion.div>
              ))}
            </div>

            <motion.div 
              initial={{ opacity: 0 }} 
              animate={{ opacity: 1 }} 
              transition={{ delay: 0.5 }}
              className="absolute bottom-10 flex space-x-6 text-white"
            >
               {socialLinks.map(({ icon: Icon, url }, idx) => (
                 <button key={idx} onClick={() => handleExternalLink(url)} className="bg-transparent border-none cursor-pointer text-white hover:text-mj-400">
                    <Icon size={24} />
                 </button>
               ))}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Content */}
      <main className="flex-grow">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-navy-900 text-white pt-16 pb-8">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
            
            {/* Brand Info */}
            <div className="space-y-4">
               <div className="flex items-center gap-3">
                 <div className="bg-white/10 p-2 rounded-lg h-14 w-auto flex items-center justify-center">
                   <Logo className="h-full w-auto object-contain" />
                 </div>
                 <h3 className="text-xl font-serif font-bold">{COMPANY_NAME}</h3>
               </div>
               <p className="text-navy-100 text-sm leading-relaxed">
                 Premier workforce solutions and IT training firm based in Chennai. We connect talent with global opportunities.
               </p>
               <div className="flex space-x-4 pt-2">
                 {socialLinks.map(({ icon: Icon, url }, idx) => (
                   <button key={idx} onClick={() => handleExternalLink(url)} className="p-2 bg-navy-800 rounded-full hover:bg-mj-600 transition-all hover:-translate-y-1 border-none cursor-pointer text-white">
                     <Icon size={18} />
                   </button>
                 ))}
               </div>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="text-lg font-bold mb-6 text-mj-400">Quick Links</h4>
              <ul className="space-y-3 text-navy-100 text-sm">
                <li><button onClick={() => handleNav('/')} className="hover:text-white hover:translate-x-1 inline-block transition-transform bg-transparent border-none cursor-pointer text-left p-0 text-navy-100">Home</button></li>
                <li><button onClick={() => handleNav('/about')} className="hover:text-white hover:translate-x-1 inline-block transition-transform bg-transparent border-none cursor-pointer text-left p-0 text-navy-100">About Us</button></li>
                <li><button onClick={() => handleNav('/industries')} className="hover:text-white hover:translate-x-1 inline-block transition-transform bg-transparent border-none cursor-pointer text-left p-0 text-navy-100">Industries</button></li>
                <li><button onClick={() => handleNav('/partners')} className="hover:text-white hover:translate-x-1 inline-block transition-transform bg-transparent border-none cursor-pointer text-left p-0 text-navy-100">Partners</button></li>
                <li><button onClick={() => handleNav('/contact')} className="hover:text-white hover:translate-x-1 inline-block transition-transform bg-transparent border-none cursor-pointer text-left p-0 text-navy-100">Contact</button></li>
              </ul>
            </div>

            {/* Services */}
            <div>
              <h4 className="text-lg font-bold mb-6 text-mj-400">Our Solutions</h4>
              <ul className="space-y-3 text-navy-100 text-sm">
                <li>Domestic Recruitment</li>
                <li>International Placement</li>
                <li>Advanced IT Training</li>
                <li>HR Outsourcing</li>
              </ul>
            </div>

            {/* Contact */}
            <div>
              <h4 className="text-lg font-bold mb-6 text-mj-400">Contact Us</h4>
              <ul className="space-y-4 text-navy-100 text-sm">
                <li className="flex items-start gap-3">
                  <MapPin size={18} className="mt-1 flex-shrink-0 text-mj-500" />
                  <span>No:116 Radha Nagar,<br/>Guduvanchery - 603202,<br/>Tamil Nadu, India</span>
                </li>
                <li className="flex items-center gap-3">
                  <Phone size={18} className="text-mj-500" />
                  <button onClick={() => handleExternalLink('tel:+919361801609')} className="hover:text-white hover:underline transition-colors text-navy-100 bg-transparent border-none cursor-pointer p-0">+91 93618 01609</button>
                </li>
                {/* WhatsApp Direct Link */}
                <li className="flex items-center gap-3">
                  <MessageCircle size={18} className="text-green-500" />
                  <button 
                    onClick={() => handleExternalLink('https://wa.me/919361801609')}
                    className="hover:text-white hover:underline transition-colors text-navy-100 bg-transparent border-none cursor-pointer p-0"
                  >
                    Chat on WhatsApp
                  </button>
                </li>
                <li className="flex items-center gap-3">
                  <Mail size={18} className="text-mj-500" />
                  <button onClick={() => handleExternalLink('mailto:hello@mjglobaltogether.com')} className="hover:text-white hover:underline transition-colors text-navy-100 bg-transparent border-none cursor-pointer p-0">hello@mjglobaltogether.com</button>
                </li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-navy-800 pt-8 text-center text-navy-400 text-xs">
            <p>&copy; {new Date().getFullYear()} MJ Global Together. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Layout;