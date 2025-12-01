import React, { useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, CheckCircle, TrendingUp } from 'lucide-react';
import { SERVICES } from '../constants';
import { motion } from 'framer-motion';

const ServiceDetail = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const service = SERVICES.find(s => s.id === id);

  useEffect(() => {
    try {
      window.scrollTo(0, 0);
    } catch (e) {
      // ignore
    }
  }, [id]);

  if (!service) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold mb-4">Service Not Found</h2>
          <button onClick={() => navigate('/')} className="text-mj-600 underline bg-transparent border-none cursor-pointer">Back to Home</button>
        </div>
      </div>
    );
  }

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="pb-24"
    >
      {/* Service Header */}
      <div className="relative h-[60vh] overflow-hidden">
        <img src={service.image} alt={service.title} className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-mj-900/70 flex items-center justify-center">
          <div className="container mx-auto px-6 text-center text-white">
             <h1 className="text-5xl md:text-6xl font-serif font-bold mb-6">{service.title}</h1>
             <p className="text-xl text-mj-100 max-w-2xl mx-auto">{service.shortDescription}</p>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-6 -mt-20 relative z-10">
        <div className="bg-white rounded-2xl shadow-xl p-10 md:p-16">
           <button 
             onClick={() => navigate('/services')} 
             className="inline-flex items-center text-mj-500 font-bold mb-8 hover:underline bg-transparent border-none cursor-pointer"
           >
              <ArrowLeft size={16} className="mr-2" /> Back to Services
           </button>

           <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
              <div className="lg:col-span-2">
                 <h2 className="text-3xl font-bold text-gray-900 mb-6">Overview</h2>
                 <p className="text-gray-600 leading-loose mb-8 text-lg">
                   {service.fullDescription}
                 </p>
                 
                 <h3 className="text-2xl font-bold text-gray-900 mb-6">Key Features</h3>
                 <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-10">
                    {service.features.map((feature, idx) => (
                      <div key={idx} className="flex items-center gap-3 p-4 bg-mj-50 rounded-lg border border-mj-100">
                        <CheckCircle className="text-mj-500" size={20} />
                        <span className="font-medium text-gray-800">{feature}</span>
                      </div>
                    ))}
                 </div>

                 {/* Insights Section */}
                 {service.insights && (
                   <motion.div 
                     initial={{ opacity: 0, y: 20 }}
                     whileInView={{ opacity: 1, y: 0 }}
                     viewport={{ once: true }}
                     className="mt-12 bg-navy-50 rounded-2xl p-6 md:p-8 border border-navy-100"
                   >
                       <h3 className="text-2xl font-bold text-navy-900 mb-2">{service.insights.title}</h3>
                       <p className="text-gray-600 mb-8 max-w-2xl">{service.insights.description}</p>
                       
                       <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 md:gap-6 mb-8">
                           {service.insights.stats.map((stat, idx) => (
                               <div key={idx} className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 text-center hover:shadow-md transition-shadow">
                                   <div className="text-2xl md:text-3xl font-bold text-mj-600 mb-1">{stat.value}</div>
                                   <div className="text-xs md:text-sm text-gray-500 font-bold uppercase tracking-wider">{stat.label}</div>
                               </div>
                           ))}
                       </div>

                       <div>
                           <h4 className="font-bold text-navy-900 mb-4 flex items-center gap-2">
                               <TrendingUp size={20} className="text-mj-500" /> Current Trending Pathways
                           </h4>
                           <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                               {service.insights.trendingList.map((item, idx) => (
                                   <div key={idx} className="flex items-center gap-3 p-3 bg-white border border-gray-100 rounded-lg shadow-sm">
                                       <div className="w-2 h-2 rounded-full bg-mj-500 flex-shrink-0"></div>
                                       <span className="text-gray-700 font-medium text-sm">{item}</span>
                                   </div>
                               ))}
                           </div>
                       </div>
                   </motion.div>
                 )}
              </div>

              <div className="lg:col-span-1">
                 <div className="bg-mj-900 text-white p-8 rounded-xl sticky top-24">
                    <h3 className="text-2xl font-serif font-bold mb-4">Interested?</h3>
                    <p className="text-mj-200 mb-6">Contact us today to discuss how we can help you with {service.title}.</p>
                    <button 
                      onClick={() => navigate('/contact')} 
                      className="block w-full py-3 bg-mj-500 hover:bg-mj-400 text-center rounded-lg font-bold transition-colors border-none cursor-pointer text-white"
                    >
                      Get a Consultation
                    </button>
                 </div>
              </div>
           </div>
        </div>
      </div>
    </motion.div>
  );
};

export default ServiceDetail;