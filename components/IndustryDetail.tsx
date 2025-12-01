import React, { useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, CheckCircle2, ArrowRight, Plus } from 'lucide-react';
import { INDUSTRIES, PARTNERS } from '../constants';
import { motion } from 'framer-motion';

const IndustryDetail = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const industry = INDUSTRIES.find(ind => ind.id === id);

  useEffect(() => {
    try {
      window.scrollTo(0, 0);
    } catch (e) {
      // ignore
    }
  }, [id]);

  if (!industry) {
    return (
      <div className="min-h-screen flex items-center justify-center pt-28">
        <div className="text-center">
          <h2 className="text-2xl font-bold mb-4">Industry Not Found</h2>
          <button onClick={() => navigate('/industries')} className="text-mj-600 underline bg-transparent border-none cursor-pointer">Back to Industries</button>
        </div>
      </div>
    );
  }

  // Map industry IDs to Partner types
  const getPartnerType = (indId: string) => {
    const map: {[key: string]: string} = {
      'healthcare': 'Healthcare',
      'construction': 'Construction',
      'it': 'Technology',
      'hospitality': 'Hospitality',
      'oil-gas': 'Energy',
      'manufacturing': 'Logistics',
      'retail': 'Retail',
      'automotive': 'Automotive',
      'agriculture': 'Agriculture',
      'aviation': 'Aviation'
    };
    return map[indId] || '';
  };

  const partnerType = getPartnerType(industry.id);
  const relatedPartners = PARTNERS.filter(p => p.type === partnerType);

  const handleExternalLink = (url: string) => {
    try {
      window.open(url, '_blank');
    } catch (e) {
      console.error("Navigation blocked", e);
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="pb-24 bg-white"
    >
      {/* Hero Section */}
      <div className="relative h-[40vh] md:h-[60vh] overflow-hidden">
        <img src={industry.image} alt={industry.title} className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-navy-900/70 flex items-center justify-center">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
             <div className="inline-flex items-center justify-center p-3 md:p-4 bg-mj-500 rounded-full mb-4 md:mb-6 shadow-lg">
                <div className="text-white scale-110 md:scale-125">
                    {industry.icon}
                </div>
             </div>
             <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-serif font-bold mb-4 md:mb-6 leading-tight">{industry.title}</h1>
             <p className="text-base md:text-xl text-mj-100 max-w-2xl mx-auto px-2">{industry.description}</p>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 -mt-10 md:-mt-20 relative z-10">
        <div className="bg-white rounded-2xl shadow-xl p-6 md:p-10 lg:p-16 border border-gray-100">
           <button onClick={() => navigate('/industries')} className="inline-flex items-center text-mj-500 font-bold mb-6 md:mb-8 hover:underline hover:-translate-x-1 transition-transform text-sm md:text-base bg-transparent border-none cursor-pointer">
              <ArrowLeft size={16} className="mr-2" /> Back to Industries
           </button>

           <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 md:gap-12">
              
              {/* Main Content */}
              <div className="lg:col-span-8 order-2 lg:order-1">
                 <h2 className="text-2xl md:text-3xl font-serif font-bold text-navy-900 mb-4 md:mb-6">Sector Overview</h2>
                 <p className="text-gray-600 leading-loose mb-8 md:mb-10 text-base md:text-lg">
                   {industry.fullDescription}
                 </p>
                 
                 <h3 className="text-xl md:text-2xl font-bold text-navy-900 mb-4 md:mb-6">Key Roles We Recruit</h3>
                 <div className="grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-4 mb-12">
                    {industry.keyRoles.map((role, idx) => (
                      <motion.div 
                        key={idx}
                        initial={{ opacity: 0, y: 10 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ delay: idx * 0.1 }}
                        className="flex items-center gap-3 p-3 md:p-4 bg-mj-50 rounded-xl border border-mj-100 hover:bg-white hover:shadow-md transition-all"
                      >
                        <CheckCircle2 className="text-mj-500 flex-shrink-0" size={20} />
                        <span className="font-medium text-navy-800 text-sm md:text-base">{role}</span>
                      </motion.div>
                    ))}
                 </div>

                 {/* Related Partners Section - Updated Design */}
                 {relatedPartners.length > 0 && (
                   <motion.div 
                     initial={{ opacity: 0 }}
                     whileInView={{ opacity: 1 }}
                     viewport={{ once: true }}
                     className="pt-10 border-t border-gray-100"
                   >
                      <h3 className="text-xl md:text-2xl font-bold text-navy-900 mb-6">Trusted Partners in this Sector</h3>
                      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6">
                         {relatedPartners.map((partner) => (
                           <motion.div 
                             whileHover={{ y: -5, scale: 1.05 }}
                             key={partner.id} 
                             className="flex flex-col items-center justify-center p-4"
                           >
                              <div className="w-20 h-20 rounded-full bg-white border border-gray-100 shadow-md flex items-center justify-center p-2 mb-3 overflow-hidden">
                                <img src={partner.logo} alt={partner.name} className="w-full h-full object-contain rounded-full" />
                              </div>
                              <span className="text-sm font-bold text-gray-700 text-center">{partner.name}</span>
                           </motion.div>
                         ))}
                         
                         {/* "And More" Dummy Card */}
                         <div className="flex flex-col items-center justify-center p-4 opacity-70">
                            <div className="w-20 h-20 rounded-full bg-gray-50 border border-gray-200 border-dashed flex items-center justify-center mb-3 text-mj-500">
                                <Plus size={24} strokeWidth={3} />
                            </div>
                            <span className="text-sm font-bold text-gray-500 text-center">And Many More...</span>
                         </div>
                      </div>
                   </motion.div>
                 )}
              </div>

              {/* Sidebar CTA */}
              <div className="lg:col-span-4 order-1 lg:order-2">
                 <div className="bg-navy-900 text-white p-6 md:p-8 rounded-2xl sticky lg:top-28 shadow-2xl relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-mj-500/20 rounded-full blur-3xl"></div>
                    
                    <h3 className="text-xl md:text-2xl font-serif font-bold mb-3 md:mb-4 relative z-10">Hire for {industry.title}</h3>
                    <p className="text-mj-100 mb-6 md:mb-8 relative z-10 text-sm leading-relaxed">
                      We have a database of pre-vetted professionals in the {industry.title} sector ready to join your team.
                    </p>
                    
                    <button 
                        onClick={() => navigate('/contact')}
                        className="block w-full py-3 md:py-4 bg-mj-500 hover:bg-mj-600 text-center rounded-lg font-bold transition-all shadow-lg hover:shadow-mj-500/50 relative z-10 flex items-center justify-center gap-2 group cursor-pointer border-none"
                    >
                      Get Started <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform"/>
                    </button>

                    <div className="mt-6 pt-6 border-t border-navy-700 relative z-10">
                        <p className="text-xs text-navy-300 mb-2 font-bold uppercase tracking-wider">Direct Contact</p>
                        <button onClick={() => handleExternalLink('tel:+919361801609')} className="block text-white font-bold hover:text-mj-400 mb-1 bg-transparent border-none cursor-pointer p-0 text-left">+91 93618 01609</button>
                        <button onClick={() => handleExternalLink('mailto:hello@mjglobaltogether.com')} className="block text-white font-bold hover:text-mj-400 bg-transparent border-none cursor-pointer p-0 text-left">hello@mjglobaltogether.com</button>
                    </div>
                 </div>
              </div>
           </div>
        </div>
      </div>
    </motion.div>
  );
};

export default IndustryDetail;