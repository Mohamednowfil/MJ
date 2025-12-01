import React from 'react';
import { motion } from 'framer-motion';
import { Star, Quote } from 'lucide-react';
import { TESTIMONIALS } from '../constants';

const TestimonialsPage = () => {
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="pt-28 pb-24 bg-gray-50 min-h-screen"
    >
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
           <h2 className="text-mj-500 font-bold tracking-widest uppercase text-sm mb-3">Client Stories</h2>
           <h1 className="text-4xl md:text-5xl font-serif font-bold text-navy-900 mb-6">What People Say About Us</h1>
           <p className="text-xl text-gray-600 max-w-2xl mx-auto">
             Don't just take our word for it. Hear from the professionals and students we've helped achieve their goals.
           </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {TESTIMONIALS.map((testimonial, index) => (
            <motion.div
              key={testimonial.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-white p-8 rounded-2xl shadow-lg border border-gray-100 hover:shadow-xl transition-shadow relative flex flex-col"
            >
              <Quote className="text-mj-100 w-12 h-12 mb-4 transform -scale-x-100" />
              
              <p className="text-gray-600 italic mb-8 leading-relaxed flex-grow">
                "{testimonial.text}"
              </p>

              <div className="flex items-center gap-4 mt-auto border-t border-gray-100 pt-6">
                <img 
                  src={testimonial.avatar} 
                  alt={testimonial.name} 
                  className="w-14 h-14 rounded-full object-cover border-2 border-mj-200"
                />
                <div>
                  <h4 className="font-bold text-navy-900">{testimonial.name}</h4>
                  <p className="text-sm text-mj-600 font-semibold">{testimonial.role}</p>
                  <div className="flex gap-0.5 mt-1">
                    {[1,2,3,4,5].map(i => (
                      <Star key={i} size={12} className="text-yellow-400 fill-yellow-400" />
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.div>
  );
};

export default TestimonialsPage;