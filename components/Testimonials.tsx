import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Quote, ChevronLeft, ChevronRight, Star, ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { TESTIMONIALS } from '../constants';

const Testimonials = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const navigate = useNavigate();
  // Only show first 3 on home page slider
  const featuredTestimonials = TESTIMONIALS.slice(0, 3);

  // Auto-advance
  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIndex((current) => (current + 1) % featuredTestimonials.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [featuredTestimonials.length]);

  const next = () => setActiveIndex((current) => (current + 1) % featuredTestimonials.length);
  const prev = () => setActiveIndex((current) => (current - 1 + featuredTestimonials.length) % featuredTestimonials.length);

  return (
    <section id="testimonials" className="py-24 bg-navy-900 text-white overflow-hidden relative">
      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
      
      {/* Background decorations */}
      <div className="absolute top-0 left-0 w-64 h-64 bg-mj-500/10 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-navy-500/20 rounded-full blur-3xl"></div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
           <h2 className="text-mj-400 font-bold tracking-widest uppercase text-sm mb-3">Testimonials</h2>
           <h3 className="text-4xl font-serif font-bold text-white">Trusted by Professionals</h3>
           <div className="w-20 h-1 bg-mj-500 mx-auto mt-6 rounded-full"></div>
        </div>

        <div className="max-w-4xl mx-auto relative">
          {/* Main Slider Card */}
          <div className="relative min-h-[400px] flex items-center justify-center">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeIndex}
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
                transition={{ duration: 0.5 }}
                className="w-full"
              >
                <div className="bg-navy-800/50 backdrop-blur-md p-8 md:p-12 rounded-3xl border border-navy-700 shadow-2xl relative">
                  <Quote className="absolute top-8 left-8 text-mj-500/20 w-16 h-16 transform -scale-x-100" />
                  
                  <div className="flex flex-col items-center text-center relative z-10">
                    <div className="w-20 h-20 mb-6 rounded-full p-1 bg-gradient-to-tr from-mj-500 to-navy-500 shadow-lg">
                      <img 
                        src={featuredTestimonials[activeIndex].avatar} 
                        alt={featuredTestimonials[activeIndex].name} 
                        className="w-full h-full rounded-full object-cover border-2 border-navy-900"
                      />
                    </div>
                    
                    <div className="flex gap-1 mb-6">
                      {[1,2,3,4,5].map(i => (
                        <Star key={i} size={16} className="text-yellow-400 fill-yellow-400" />
                      ))}
                    </div>

                    <p className="text-xl md:text-2xl text-gray-200 font-serif italic mb-8 leading-relaxed">
                      "{featuredTestimonials[activeIndex].text}"
                    </p>

                    <div>
                      <h4 className="text-xl font-bold text-white mb-1">{featuredTestimonials[activeIndex].name}</h4>
                      <p className="text-mj-400 text-sm uppercase tracking-wider font-semibold">{featuredTestimonials[activeIndex].role}</p>
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Controls */}
          <div className="flex flex-col items-center gap-8 mt-10">
            <div className="flex justify-center items-center gap-6">
              <button 
                onClick={prev}
                className="p-3 rounded-full bg-navy-800 border border-navy-700 text-white hover:bg-mj-600 hover:border-mj-500 transition-all hover:scale-110 shadow-lg cursor-pointer"
                aria-label="Previous testimonial"
              >
                <ChevronLeft size={24} />
              </button>
              <div className="flex gap-3">
                {featuredTestimonials.map((_, idx) => (
                  <button
                    key={idx}
                    onClick={() => setActiveIndex(idx)}
                    className={`h-2 rounded-full transition-all duration-300 cursor-pointer border-none ${
                      idx === activeIndex ? 'bg-mj-500 w-8' : 'bg-navy-700 w-2 hover:bg-navy-600'
                    }`}
                    aria-label={`Go to testimonial ${idx + 1}`}
                  />
                ))}
              </div>
              <button 
                onClick={next}
                className="p-3 rounded-full bg-navy-800 border border-navy-700 text-white hover:bg-mj-600 hover:border-mj-500 transition-all hover:scale-110 shadow-lg cursor-pointer"
                aria-label="Next testimonial"
              >
                <ChevronRight size={24} />
              </button>
            </div>
            
            <button 
              onClick={() => navigate('/testimonials')}
              className="group flex items-center gap-2 text-mj-400 font-bold hover:text-white transition-colors border-b border-transparent hover:border-white pb-1 bg-transparent cursor-pointer"
            >
              View All Success Stories <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform"/>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;