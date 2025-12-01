import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { SERVICES } from '../constants';
import { Reveal, StaggerContainer, StaggerItem } from './ScrollReveal';

const Services = () => {
  const navigate = useNavigate();

  return (
    <div className="pt-24 pb-24 md:pt-28 md:pb-24 bg-gradient-to-b from-white via-mj-50/30 to-white relative overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 border-b border-mj-200 pb-8">
          <div className="max-w-2xl">
            <Reveal>
              <h2 className="text-mj-500 font-bold tracking-widest uppercase text-sm mb-3">Our Expertise</h2>
            </Reveal>
            <Reveal delay={0.1}>
              <h1 className="text-4xl lg:text-5xl font-serif font-bold text-navy-900 mb-4">Comprehensive Workforce & Training Solutions</h1>
            </Reveal>
            <Reveal delay={0.2}>
              <p className="text-gray-600 leading-relaxed">
                We offer a holistic range of services designed to meet the dynamic needs of the global job market and the technology sector. From domestic staffing in Chennai to deploying skilled manpower to the Middle East, and upskilling professionals in advanced IT domains, we are your full-service partners in growth.
              </p>
            </Reveal>
          </div>
          <div className="hidden md:block">
             <button onClick={() => navigate('/contact')} className="text-mj-600 font-bold hover:text-mj-800 flex items-center gap-2 bg-transparent border-none cursor-pointer">Get a Consultation <ArrowRight size={20}/></button>
          </div>
        </div>

        <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
          {SERVICES.map((service) => (
            <StaggerItem key={service.id}>
              <div onClick={() => navigate(`/service/${service.id}`)} className="block group cursor-pointer h-full">
                <div className="relative h-80 sm:h-96 rounded-2xl overflow-hidden shadow-lg border border-gray-100">
                  <div className="absolute inset-0 bg-navy-900 group-hover:bg-navy-800 transition-colors">
                    <img 
                      src={service.image} 
                      alt={service.title} 
                      loading="lazy"
                      className="w-full h-full object-cover opacity-50 group-hover:scale-110 transition-transform duration-700"
                    />
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-navy-900/95 via-navy-900/50 to-transparent p-6 sm:p-8 flex flex-col justify-end">
                    
                    {/* Updated Icon Container - Logo Style */}
                    <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center mb-6 shadow-[0_8px_30px_rgb(0,0,0,0.2)] group-hover:-translate-y-2 group-hover:scale-105 transition-all duration-300">
                       {service.icon}
                    </div>

                    <h4 className="text-2xl sm:text-3xl font-serif font-bold text-white mb-3">{service.title}</h4>
                    <p className="text-mj-100 mb-6 text-base sm:text-lg line-clamp-2">{service.shortDescription}</p>
                    <div className="flex items-center text-white text-sm font-bold uppercase tracking-wider group-hover:text-mj-300 transition-colors">
                      View Details <ArrowRight size={16} className="ml-2 group-hover:translate-x-2 transition-transform" />
                    </div>
                  </div>
                </div>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>
        
        {/* Mobile CTA */}
        <div className="mt-8 md:hidden text-center">
           <button onClick={() => navigate('/contact')} className="inline-flex items-center text-mj-600 font-bold hover:text-mj-800 gap-2 bg-transparent border-none cursor-pointer">Get a Consultation <ArrowRight size={20}/></button>
        </div>
      </div>
    </div>
  );
};

export default Services;