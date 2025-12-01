import React from 'react';
import { INDUSTRIES } from '../constants';
import { ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { Reveal, StaggerContainer, StaggerItem } from './ScrollReveal';

const Industry = () => {
  const navigate = useNavigate();

  return (
    <div className="pt-28 pb-24 bg-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16 max-w-3xl mx-auto">
          <Reveal width="100%">
            <h2 className="text-mj-500 font-bold tracking-widest uppercase text-sm mb-3">Our Expertise</h2>
            <h1 className="text-4xl lg:text-5xl font-serif font-bold text-navy-900 mb-6">Industries We Serve</h1>
          </Reveal>
          <Reveal width="100%" delay={0.2}>
            <p className="text-xl text-gray-600 leading-relaxed">
              MJ Global Together provides specialized human resource solutions across a diverse range of sectors. Our recruitment experts in Chennai possess deep domain knowledge, ensuring that we identify the right talent with the specific technical skills required for industries ranging from Oil & Gas to Healthcare and IT.
            </p>
          </Reveal>
        </div>

        <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {INDUSTRIES.map((ind) => (
            <StaggerItem key={ind.id} className="h-full">
              <div 
                className="group relative bg-white rounded-2xl border border-gray-100 shadow-lg overflow-hidden hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 h-full flex flex-col"
                onClick={() => navigate(`/industries/${ind.id}`)}
              >
                <div className="block h-full flex flex-col cursor-pointer">
                  {/* Image Header */}
                  <div className="h-48 overflow-hidden relative">
                    <div className="absolute inset-0 bg-navy-900/30 group-hover:bg-navy-900/10 transition-colors z-10"></div>
                    <img 
                      src={ind.image} 
                      alt={ind.title} 
                      loading="lazy"
                      className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700" 
                    />
                    <div className="absolute bottom-[-24px] right-6 z-20 bg-white w-16 h-16 rounded-xl shadow-md flex items-center justify-center border-t-4 border-mj-500">
                        {ind.icon}
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-8 pt-10 flex flex-col flex-grow">
                    <h3 className="text-2xl font-bold text-navy-900 mb-3 group-hover:text-mj-600 transition-colors">{ind.title}</h3>
                    <p className="text-gray-600 mb-6 line-clamp-3 leading-relaxed flex-grow">
                      {ind.description}
                    </p>
                    <div className="inline-flex items-center text-sm font-bold text-navy-800 uppercase tracking-wider group-hover:text-mj-600 mt-auto">
                      Explore Sector <ArrowRight size={16} className="ml-2 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>
                </div>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>

        {/* Bottom CTA */}
        <Reveal width="100%" delay={0.2}>
          <div className="mt-20 p-12 bg-navy-900 rounded-3xl text-center relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10"></div>
            <div className="relative z-10">
               <h2 className="text-3xl font-serif font-bold text-white mb-6">Don't see your industry?</h2>
               <p className="text-mj-100 mb-8 max-w-2xl mx-auto">
                 Our recruitment specialists are adaptable and have experience in many niche markets. Contact our Chennai office to discuss your specific requirements.
               </p>
               <button 
                onClick={() => navigate('/contact')}
                className="inline-block px-8 py-3 bg-mj-500 hover:bg-mj-600 text-white font-bold rounded-lg transition-colors cursor-pointer border-none"
               >
                 Contact Us
               </button>
            </div>
          </div>
        </Reveal>
      </div>
    </div>
  );
};

export default Industry;