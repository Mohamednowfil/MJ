import React from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, TrendingUp, HeartHandshake, Globe2, CheckCircle, Users, Briefcase, Code, Layers } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const features = [
  {
    icon: <ShieldCheck size={40} />,
    title: "Trusted Reliability",
    description: "We are a government-registered firm adhering to strict MEA (Ministry of External Affairs) guidelines. Our operations are transparent, compliant, and audit-ready."
  },
  {
    icon: <Globe2 size={40} />,
    title: "Global Reach",
    description: "Our network isn't just a list of names. We have active, on-the-ground partnerships in over 25 countries, ensuring real support for candidates post-landing."
  },
  {
    icon: <TrendingUp size={40} />,
    title: "Career Growth Focus",
    description: "We don't believe in 'stop-gap' jobs. We match candidates with roles that offer genuine career progression, skill development, and long-term stability."
  },
  {
    icon: <HeartHandshake size={40} />,
    title: "Personalized Support",
    description: "From the first consultation to your first day at work, a dedicated case manager is assigned to you. You are never just a file number to us."
  }
];

const WhyUsPage = () => {
  const navigate = useNavigate();
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="pt-28 pb-24 bg-white"
    >
      {/* Header Section */}
      <div className="container mx-auto px-6 mb-20">
        <div className="text-center max-w-4xl mx-auto">
           <h2 className="text-mj-500 font-bold tracking-widest uppercase text-sm mb-3">Our Value Proposition</h2>
           <h1 className="text-4xl md:text-6xl font-serif font-bold text-navy-900 mb-6">Why Choose MJ Global Together?</h1>
           <p className="text-xl text-gray-600 leading-relaxed">
             In a crowded market, we distinguish ourselves through integrity, speed, and a deep understanding of human potential. Here is why thousands of professionals and trainees trust us with their futures.
           </p>
        </div>
      </div>

      {/* Main Features Grid */}
      <div className="bg-mj-50 py-20 mb-20">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="flex gap-6 items-start p-8 bg-white rounded-2xl shadow-sm border border-mj-100 hover:shadow-xl hover:-translate-y-1 transition-all"
              >
                <div className="flex-shrink-0 w-16 h-16 rounded-full bg-mj-100 flex items-center justify-center text-mj-600">
                  {feature.icon}
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-navy-900 mb-3">{feature.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{feature.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Detailed Advantages by User Type */}
      <div className="container mx-auto px-6 mb-24">
         <h2 className="text-3xl font-serif font-bold text-navy-900 mb-12 text-center">Tailored Advantages</h2>
         
         <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* For Employers */}
            <div className="bg-navy-900 text-white p-8 rounded-3xl relative overflow-hidden">
               <div className="absolute top-0 right-0 bg-white/10 w-32 h-32 rounded-full blur-2xl"></div>
               <Briefcase className="text-mj-400 mb-6" size={40} />
               <h3 className="text-2xl font-bold mb-6">For Employers</h3>
               <ul className="space-y-4">
                  <li className="flex items-start gap-3">
                     <CheckCircle className="text-mj-500 flex-shrink-0 mt-1" size={20} />
                     <span className="text-navy-100"><strong>48-Hour Turnaround:</strong> Pre-vetted profiles sent within 2 days.</span>
                  </li>
                  <li className="flex items-start gap-3">
                     <CheckCircle className="text-mj-500 flex-shrink-0 mt-1" size={20} />
                     <span className="text-navy-100"><strong>Replacement Guarantee:</strong> Free replacement if a candidate leaves within 90 days.</span>
                  </li>
                  <li className="flex items-start gap-3">
                     <CheckCircle className="text-mj-500 flex-shrink-0 mt-1" size={20} />
                     <span className="text-navy-100"><strong>Compliance Check:</strong> We handle all legal documentation and background checks.</span>
                  </li>
               </ul>
            </div>

            {/* For Job Seekers */}
            <div className="bg-white border border-gray-200 p-8 rounded-3xl shadow-lg">
               <Users className="text-navy-600 mb-6" size={40} />
               <h3 className="text-2xl font-bold text-navy-900 mb-6">For Job Seekers</h3>
               <ul className="space-y-4">
                  <li className="flex items-start gap-3">
                     <CheckCircle className="text-green-500 flex-shrink-0 mt-1" size={20} />
                     <span className="text-gray-600"><strong>Zero Hidden Fees:</strong> Transparent fee structure for international processing.</span>
                  </li>
                  <li className="flex items-start gap-3">
                     <CheckCircle className="text-green-500 flex-shrink-0 mt-1" size={20} />
                     <span className="text-gray-600"><strong>Resume Building:</strong> Free consultation to optimize your CV for ATS systems.</span>
                  </li>
                  <li className="flex items-start gap-3">
                     <CheckCircle className="text-green-500 flex-shrink-0 mt-1" size={20} />
                     <span className="text-gray-600"><strong>Interview Prep:</strong> Mock interviews and coaching specific to the target country.</span>
                  </li>
               </ul>
            </div>

            {/* For IT Aspirants */}
            <div className="bg-mj-50 p-8 rounded-3xl border border-mj-200">
               <Code className="text-mj-600 mb-6" size={40} />
               <h3 className="text-2xl font-bold text-navy-900 mb-6">For IT Aspirants</h3>
               <ul className="space-y-4">
                  <li className="flex items-start gap-3">
                     <CheckCircle className="text-mj-600 flex-shrink-0 mt-1" size={20} />
                     <span className="text-gray-700"><strong>Live Projects:</strong> Gain experience on real-world industry projects.</span>
                  </li>
                  <li className="flex items-start gap-3">
                     <CheckCircle className="text-mj-600 flex-shrink-0 mt-1" size={20} />
                     <span className="text-gray-700"><strong>Placement Assist:</strong> Direct interviews with our hiring partners after certification.</span>
                  </li>
                  <li className="flex items-start gap-3">
                     <CheckCircle className="text-mj-600 flex-shrink-0 mt-1" size={20} />
                     <span className="text-gray-700"><strong>Mentorship:</strong> 1-on-1 guidance from Senior Software Architects.</span>
                  </li>
               </ul>
            </div>
         </div>
      </div>

      {/* Our Process / Roadmap */}
      <div className="bg-navy-900 text-white py-20">
         <div className="container mx-auto px-6">
            <div className="text-center mb-16">
               <h2 className="text-mj-500 font-bold tracking-widest uppercase text-sm mb-3">Roadmap to Success</h2>
               <h3 className="text-3xl font-serif font-bold">Our Simple 4-Step Process</h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
               {[
                 { step: "01", title: "Consultation", desc: "We analyze your profile, skills, and aspirations in detail." },
                 { step: "02", title: "Strategy", desc: "We map the best training path or job markets for your specific profile." },
                 { step: "03", title: "Execution", desc: "Rigorous training, documentation, and interview preparation." },
                 { step: "04", title: "Placement", desc: "Interview scheduling, selection, and onboarding support." }
               ].map((item, idx) => (
                 <div key={idx} className="relative p-6 border border-navy-700 rounded-2xl hover:bg-navy-800 transition-colors">
                    <span className="text-5xl font-bold text-navy-800 absolute top-4 right-6 opacity-50">{item.step}</span>
                    <Layers className="text-mj-500 mb-4" size={32} />
                    <h4 className="text-xl font-bold mb-3 relative z-10">{item.title}</h4>
                    <p className="text-navy-200 text-sm relative z-10">{item.desc}</p>
                 </div>
               ))}
            </div>
            
            <div className="text-center mt-12">
               <button 
                onClick={() => navigate('/contact')} 
                className="inline-block px-10 py-4 bg-mj-600 text-white font-bold rounded-lg shadow-lg hover:bg-mj-700 hover:shadow-mj-500/30 hover:-translate-y-1 transition-all cursor-pointer border-none"
               >
                  Start Your Journey Now
               </button>
            </div>
         </div>
      </div>

    </motion.div>
  );
};

export default WhyUsPage;