import React from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, TrendingUp, HeartHandshake, Globe2 } from 'lucide-react';

const features = [
  {
    icon: <ShieldCheck size={40} />,
    title: "Trusted Reliability",
    description: "Built on a foundation of integrity and compliance from day one."
  },
  {
    icon: <Globe2 size={40} />,
    title: "Global Reach",
    description: "Extensive network across multiple continents and top universities."
  },
  {
    icon: <TrendingUp size={40} />,
    title: "Career Growth",
    description: "We focus on long-term career trajectories, not just quick jobs."
  },
  {
    icon: <HeartHandshake size={40} />,
    title: "Personalized Support",
    description: "Dedicated consultants guiding you through every step of the process."
  }
];

const WhyUs = () => {
  return (
    <section id="why-us" className="py-24 bg-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
           <h2 className="text-mj-500 font-bold tracking-widest uppercase text-sm mb-3">Why Choose Us</h2>
           <h3 className="text-4xl font-serif font-bold text-gray-900">Excellence in Every Interaction</h3>
           <div className="w-20 h-1 bg-mj-500 mx-auto mt-6 rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              whileHover={{ y: -10 }}
              className="p-8 rounded-2xl bg-mj-50 border border-mj-100 hover:bg-white hover:shadow-2xl hover:shadow-mj-200/50 transition-all duration-300 group"
            >
              <div className="w-16 h-16 rounded-2xl bg-white flex items-center justify-center text-mj-600 shadow-md mb-6 group-hover:bg-mj-500 group-hover:text-white transition-colors">
                {feature.icon}
              </div>
              <h4 className="text-xl font-bold text-gray-900 mb-3">{feature.title}</h4>
              <p className="text-gray-600 leading-relaxed text-sm">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyUs;