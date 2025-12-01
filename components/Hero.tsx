import React from 'react';
import { motion } from 'framer-motion';
import { FloatingElements } from './FloatingElements';
import { ArrowRight, CheckCircle2, Users, Code } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const Hero = () => {
  const navigate = useNavigate();

  return (
    <section id="home" className="relative min-h-[90vh] flex items-center justify-center overflow-x-hidden bg-gradient-to-r from-mj-50 via-white to-white pt-28 pb-20 lg:py-0">
      <FloatingElements />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">

        {/* Text Content - Appears First on Mobile */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center lg:text-left order-1"
        >
          <div className="inline-block px-4 py-1.5 mb-6 bg-white text-navy-900 rounded-full text-xs font-bold tracking-widest uppercase border border-mj-200 shadow-sm">
            Human resources for job and education both domestic and international
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-7xl font-serif font-bold text-navy-900 leading-tight mb-6">
            Empowering Your <br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-mj-600 to-navy-700">Global Ambitions</span>
          </h1>

          <p className="text-base sm:text-lg text-gray-600 mb-8 max-w-lg leading-relaxed mx-auto lg:mx-0">
            From our headquarters in Guduvanchery, Chennai, we connect talent with opportunity. Whether it's a dream job abroad or advanced IT coaching, MJ Global Together is your trusted bridge to the future.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 mb-10 justify-center lg:justify-start">
            <button 
              onClick={() => navigate('/contact')}
              className="px-8 py-4 bg-navy-900 text-white rounded-lg font-bold shadow-lg shadow-navy-900/30 hover:bg-navy-800 hover:shadow-xl hover:-translate-y-1 transition-all flex items-center justify-center gap-2 group cursor-pointer border-none"
            >
              Start Your Journey
              <ArrowRight className="group-hover:translate-x-1 transition-transform" size={20} />
            </button>
            <button 
              onClick={() => navigate('/services')}
              className="px-8 py-4 bg-white text-navy-900 border border-mj-200 rounded-lg font-bold hover:bg-mj-50 transition-all flex items-center justify-center cursor-pointer"
            >
              Our Solutions
            </button>
          </div>

          <div className="space-y-2 flex flex-col items-center lg:items-start">
            <div className="flex items-center gap-2 text-sm text-gray-500">
              <CheckCircle2 size={16} className="text-mj-500" />
              <span>Government Registered Firm</span>
            </div>
            <div className="flex items-center gap-2 text-sm text-gray-500">
              <CheckCircle2 size={16} className="text-mj-500" />
              <span>Industry-Standard Tech Training</span>
            </div>
          </div>
        </motion.div>

        {/* Visual Content - Appears Second on Mobile */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative w-full max-w-lg mx-auto lg:max-w-none perspective-1000 order-2"
        >
           <div className="relative w-full aspect-[4/5] md:aspect-square lg:h-[650px] lg:aspect-auto mx-auto rounded-3xl">
              {/* Main Image */}
              <motion.div
                className="absolute inset-0 rounded-3xl overflow-hidden shadow-2xl border-4 border-white z-10"
                whileHover={{ scale: 1.01 }}
                transition={{ duration: 0.5 }}
              >
                  {/* Global Professional Image */}
                  <img
                    src="https://images.unsplash.com/photo-1573164713714-d95e436ab8d6?q=80&w=2069&auto=format&fit=crop"
                    alt="Global Opportunities with MJ Global"
                    className="w-full h-full object-cover"
                  />
                  {/* Subtle Gradient Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-navy-900/60 via-transparent to-transparent"></div>
                  
                  <div className="absolute bottom-6 left-6 z-10 text-white hidden md:block">
                     <p className="font-serif font-bold text-lg">Explore the World</p>
                     <p className="text-xs text-mj-200 uppercase tracking-wider">With MJ Global Together</p>
                  </div>
              </motion.div>

              {/* Floating Card 1: 5,000+ Placed */}
              <motion.div
                initial={{ x: -30, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: 0.6, duration: 0.6 }}
                className="absolute bottom-12 left-0 md:bottom-20 md:-left-12 z-20 bg-white p-4 pr-8 rounded-r-2xl rounded-bl-2xl shadow-[0_20px_50px_rgba(0,0,0,0.15)] border-l-[6px] border-mj-500 flex items-center gap-4 animate-float"
              >
                 <div className="bg-mj-100 p-3 rounded-full text-mj-600">
                    <Users size={24} />
                 </div>
                 <div>
                    <h3 className="text-2xl md:text-3xl font-bold text-navy-900 leading-none">5,000+</h3>
                    <p className="text-[10px] md:text-xs text-gray-500 font-bold uppercase tracking-wider mt-1">Candidates Placed</p>
                 </div>
              </motion.div>

              {/* Floating Card 2: IT Training */}
              <motion.div
                initial={{ x: 30, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: 0.8, duration: 0.6 }}
                className="absolute top-10 right-0 md:top-16 md:-right-8 z-20 bg-white p-4 pl-8 rounded-l-2xl rounded-tr-2xl shadow-[0_20px_50px_rgba(0,0,0,0.15)] border-r-[6px] border-navy-500 flex items-center gap-4"
              >
                 <div className="text-right">
                    <h3 className="text-2xl md:text-3xl font-bold text-navy-900 leading-none">1,200+</h3>
                    <p className="text-[10px] md:text-xs text-gray-500 font-bold uppercase tracking-wider mt-1">Professionals Trained</p>
                 </div>
                 <div className="bg-navy-100 p-3 rounded-full text-navy-600">
                    <Code size={24} />
                 </div>
              </motion.div>

              {/* Decorative Circle */}
              <div className="absolute -top-10 -left-10 w-40 h-40 bg-mj-200 rounded-full mix-blend-multiply filter blur-3xl opacity-50 z-0"></div>
              <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-navy-200 rounded-full mix-blend-multiply filter blur-3xl opacity-50 z-0"></div>
           </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;