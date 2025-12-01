import React from 'react';
import { PARTNERS } from '../constants';
import { Handshake, ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { Reveal, StaggerContainer, StaggerItem } from './ScrollReveal';

const Partners = () => {
  const navigate = useNavigate();

  return (
    <div className="pt-24 pb-16 md:pt-28 md:pb-24 bg-mj-50/50 min-h-screen">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 md:mb-16 max-w-3xl mx-auto">
          <Reveal width="100%">
            <div className="inline-flex items-center justify-center p-3 bg-mj-100 text-mj-700 rounded-full mb-6">
               <Handshake size={24} />
            </div>
            <h1 className="text-3xl md:text-5xl font-serif font-bold text-navy-900 mb-6">Our Global Partners</h1>
            <p className="text-base md:text-xl text-gray-600 leading-relaxed">
              We collaborate with industry leaders, top universities, and multinational corporations to create a network of opportunity that spans the globe.
            </p>
          </Reveal>
        </div>

        {/* Partners Grid - Circular Layout */}
        <StaggerContainer className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-6 md:gap-12 mb-16 md:mb-24 justify-items-center">
          {PARTNERS.map((partner) => (
            <StaggerItem key={partner.id} className="w-full">
              <div className="group flex flex-col items-center justify-center w-full">
                <div className="w-24 h-24 sm:w-28 sm:h-28 md:w-36 md:h-36 relative bg-white rounded-full shadow-lg border-2 border-gray-100 flex items-center justify-center p-4 md:p-6 overflow-hidden transition-all duration-300 group-hover:scale-110 group-hover:shadow-2xl group-hover:border-mj-400">
                  <div className="absolute inset-0 bg-mj-50 opacity-0 group-hover:opacity-10 transition-opacity duration-300 rounded-full"></div>
                  <img 
                    src={partner.logo} 
                    alt={partner.name}
                    loading="lazy" 
                    className="w-full h-full object-contain filter grayscale group-hover:grayscale-0 transition-all duration-500 rounded-full"
                  />
                </div>
                <div className="mt-4 text-center opacity-80 group-hover:opacity-100 transition-opacity transform group-hover:-translate-y-1">
                  <h3 className="font-bold text-navy-900 text-xs sm:text-sm group-hover:text-mj-600 transition-colors">{partner.name}</h3>
                  <p className="text-[10px] text-gray-500 font-semibold uppercase tracking-wider">{partner.type}</p>
                </div>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>

        {/* Become a Partner Section */}
        <Reveal width="100%">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-0 lg:gap-12 items-center bg-white rounded-3xl shadow-xl overflow-hidden border border-gray-100">
             <div className="p-8 md:p-12">
                <h2 className="text-2xl md:text-3xl font-serif font-bold text-navy-900 mb-4">Become a Partner</h2>
                <p className="text-gray-600 mb-8 leading-relaxed text-sm md:text-base">
                  Join our network of employers and educational institutions. Together, we can shape careers and build the workforce of tomorrow. Whether you are looking for talent or looking to attract international students, we have the expertise to help you succeed.
                </p>
                <div className="space-y-4 mb-8 text-sm md:text-base">
                   <div className="flex items-center gap-3">
                      <div className="w-2 h-2 rounded-full bg-mj-500 flex-shrink-0"></div>
                      <span className="font-medium text-gray-700">Access to a pre-screened global talent pool</span>
                   </div>
                   <div className="flex items-center gap-3">
                      <div className="w-2 h-2 rounded-full bg-mj-500 flex-shrink-0"></div>
                      <span className="font-medium text-gray-700">Streamlined international hiring processes</span>
                   </div>
                   <div className="flex items-center gap-3">
                      <div className="w-2 h-2 rounded-full bg-mj-500 flex-shrink-0"></div>
                      <span className="font-medium text-gray-700">Joint marketing and recruitment events</span>
                   </div>
                </div>
                <button onClick={() => navigate('/contact')} className="inline-flex items-center px-8 py-3 bg-navy-900 hover:bg-navy-800 text-white font-bold rounded-lg transition-colors gap-2 w-full sm:w-auto justify-center cursor-pointer border-none">
                  Join Network <ArrowRight size={18} />
                </button>
             </div>
             <div className="h-64 lg:h-full min-h-[300px] lg:min-h-[400px] relative">
                <img 
                  src="https://images.unsplash.com/photo-1560179707-f14e90ef3623?q=80&w=2073" 
                  alt="Partnership Handshake" 
                  loading="lazy"
                  className="absolute inset-0 w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-mj-900/20 mix-blend-multiply"></div>
             </div>
          </div>
        </Reveal>
      </div>
    </div>
  );
};

export default Partners;