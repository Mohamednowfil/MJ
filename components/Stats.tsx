import React from 'react';
import { motion } from 'framer-motion';
import { Users, Code, Award, Globe2 } from 'lucide-react';

const stats = [
  {
    id: 1,
    value: "5,000+",
    label: "Candidates Placed",
    subtext: "In top global firms",
    icon: <Users className="w-8 h-8 text-mj-400" />
  },
  {
    id: 2,
    value: "1,200+",
    label: "Professionals Trained",
    subtext: "Upskilled in latest Tech",
    icon: <Code className="w-8 h-8 text-mj-400" />
  },
  {
    id: 3,
    value: "98%",
    label: "Visa Success Rate",
    subtext: "Document precision",
    icon: <Award className="w-8 h-8 text-mj-400" />
  },
  {
    id: 4,
    value: "200+",
    label: "Global Partners",
    subtext: "Across 25 countries",
    icon: <Globe2 className="w-8 h-8 text-mj-400" />
  }
];

const Stats = () => {
  return (
    <section className="bg-navy-900 py-12 md:py-16 relative overflow-hidden border-t border-navy-800">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5" style={{ backgroundImage: 'radial-gradient(#ffffff 1px, transparent 1px)', backgroundSize: '30px 30px' }}></div>
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              whileHover={{ y: -5 }}
              className="bg-navy-800/50 backdrop-blur-sm p-6 rounded-2xl border border-navy-700 hover:border-mj-500/50 transition-all duration-300 group"
            >
              <div className="flex items-center gap-4 mb-4">
                <div className="p-3 bg-navy-900 rounded-lg group-hover:bg-mj-900/50 transition-colors shadow-lg border border-navy-700">
                  {stat.icon}
                </div>
                <div className="text-3xl md:text-4xl font-serif font-bold text-white group-hover:text-mj-400 transition-colors">
                  {stat.value}
                </div>
              </div>
              <div>
                <h3 className="text-lg font-bold text-mj-100">{stat.label}</h3>
                <p className="text-sm text-navy-300 mt-1">{stat.subtext}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Stats;