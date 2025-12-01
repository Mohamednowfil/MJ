// import React from 'react';
// import { motion } from 'framer-motion';
// import { Target, Compass, Heart, Award, Users, Globe, Rocket } from 'lucide-react';
// import { Reveal, StaggerContainer, StaggerItem } from './ScrollReveal';

// const About = () => {
//   return (
//     <div className="pt-28 pb-24 bg-white relative overflow-hidden">
//       {/* Background Decoration */}
//       <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-mj-50 rounded-full blur-3xl -translate-y-1/2 translate-x-1/4 opacity-50"></div>

//       <div className="container mx-auto px-6 relative z-10">
//         {/* Hero Section */}
//         <div className="text-center mb-20 max-w-4xl mx-auto">
//           <Reveal width="100%">
//             <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-mj-100 text-mj-800 rounded-full text-xs font-bold tracking-widest uppercase mb-6">
//               <Rocket size={14} /> Established 2025
//             </div>
//             <h1 className="text-5xl md:text-6xl font-serif font-bold text-navy-900 mb-8 leading-tight">
//               We Are The Future of <br/><span className="text-mj-500">Workforce Excellence</span>
//             </h1>
//             <p className="text-xl text-gray-600 leading-relaxed">
//               Headquartered in Guduvanchery, Chennai, MJ Global Together is a new-age workforce solutions and IT training firm born in the digital era. We don't just fill positions; we engineer careers for the future.
//             </p>
//           </Reveal>
//         </div>

//         {/* Vision & Mission Cards */}
//         <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-24">
//           <Reveal>
//             <motion.div 
//               whileHover={{ y: -5 }}
//               className="bg-navy-900 text-white p-10 rounded-3xl relative overflow-hidden shadow-xl h-full"
//             >
//                <div className="absolute top-0 right-0 w-40 h-40 bg-mj-500 rounded-full blur-3xl opacity-20 -translate-y-1/2 translate-x-1/2"></div>
//                <Compass size={48} className="text-mj-400 mb-6" />
//                <h2 className="text-3xl font-serif font-bold mb-4">Our Vision</h2>
//                <p className="text-navy-100 text-lg leading-relaxed">
//                  To be the world's most trusted partner for talent and technology, creating a borderless ecosystem where skilled professionals find their perfect role, regardless of geography.
//                </p>
//             </motion.div>
//           </Reveal>

//           <Reveal delay={0.2}>
//             <motion.div 
//               whileHover={{ y: -5 }}
//               className="bg-mj-50 text-navy-900 p-10 rounded-3xl border border-mj-100 relative overflow-hidden shadow-lg h-full"
//             >
//                <Target size={48} className="text-mj-600 mb-6" />
//                <h2 className="text-3xl font-serif font-bold mb-4">Our Mission</h2>
//                <p className="text-gray-700 text-lg leading-relaxed">
//                  To empower individuals through ethical recruitment and advanced technical training, while enabling organizations to build diverse, resilient, and high-performing teams through precision matchmaking.
//                </p>
//             </motion.div>
//           </Reveal>
//         </div>

//         {/* Main Narrative Content */}
//         <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center mb-24">
//           <div className="relative hidden md:block">
//              <Reveal>
//                <div className="relative z-10 rounded-3xl overflow-hidden shadow-2xl">
//                   <img 
//                     src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=2070" 
//                     alt="Digital Workforce" 
//                     loading="lazy"
//                     className="w-full h-auto object-cover" 
//                   />
//                   <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-8 text-white">
//                     <p className="font-bold text-lg">Tech-Driven Solutions</p>
//                     <p className="text-sm opacity-80">Integrating AI with Human Expertise</p>
//                   </div>
//                </div>
//                {/* Decorative Elements */}
//                <div className="absolute -bottom-6 -right-6 w-full h-full border-2 border-mj-200 rounded-3xl -z-10"></div>
//              </Reveal>
//           </div>

//           <div>
//             <Reveal delay={0.2}>
//               <h2 className="text-mj-500 font-bold tracking-widest uppercase text-sm mb-4">Who We Are</h2>
//               <h3 className="text-4xl font-serif font-bold text-navy-900 mb-6">Born Digital. Built for Speed.</h3>
              
//               <div className="space-y-6 text-gray-600 text-lg leading-relaxed">
//                 <p>
//                   MJ Global Together was founded in 2025 with a singular vision: <strong>To modernize the traditional recruitment landscape.</strong> Unburdened by legacy systems, we leverage the latest AI tools and training methodologies from day one.
//                 </p>
//                 <p>
//                   We recognized a gap in the market: the disconnect between rapid technological advancement and traditional hiring practices. Our firm bridges this by integrating advanced IT training directly with placement services.
//                 </p>
//                 <p>
//                   Whether it's deploying skilled manpower to the Middle East or upskilling the next generation of Full Stack Developers, our approach is fresh, agile, and strictly results-oriented.
//                 </p>
//               </div>

//               <div className="grid grid-cols-2 gap-6 mt-10">
//                  <div className="p-4 bg-gray-50 rounded-xl border-l-4 border-mj-500">
//                     <h4 className="font-bold text-navy-900 mb-1">ISO Compliant</h4>
//                     <p className="text-sm text-gray-500">Modern Quality Standards</p>
//                  </div>
//                  <div className="p-4 bg-gray-50 rounded-xl border-l-4 border-navy-500">
//                     <h4 className="font-bold text-navy-900 mb-1">Govt. Registered</h4>
//                     <p className="text-sm text-gray-500">Ministry of External Affairs</p>
//                  </div>
//               </div>
//             </Reveal>
//           </div>
//         </div>

//         {/* Philosophy Section */}
//         <Reveal width="100%">
//           <div className="bg-navy-50 rounded-3xl p-10 md:p-16 mb-20">
//              <div className="text-center mb-12">
//                <h2 className="text-3xl font-serif font-bold text-navy-900 mb-4">The MJ Philosophy</h2>
//                <p className="text-gray-600 max-w-2xl mx-auto">
//                  We believe in the "Human" in Human Resources. Our methodology is driven by three core pillars that define every interaction.
//                </p>
//              </div>

//              <StaggerContainer className="grid grid-cols-1 md:grid-cols-3 gap-8">
//                 {[
//                   {
//                     icon: <Users size={32} />,
//                     title: "People First",
//                     desc: "We look beyond resumes. We assess personality, cultural fit, and long-term aspirations to ensure sustainable placements."
//                   },
//                   {
//                     icon: <Award size={32} />,
//                     title: "Excellence Driven",
//                     desc: "We maintain rigorous standards. From candidate screening to technical training curricula, we never compromise on quality."
//                   },
//                   {
//                     icon: <Heart size={32} />,
//                     title: "Empathy Led",
//                     desc: "Relocation and career changes are life events. We provide emotional and logistical support throughout the journey."
//                   }
//                 ].map((item, idx) => (
//                   <StaggerItem key={idx}>
//                     <div className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-md transition-shadow text-center h-full">
//                        <div className="w-16 h-16 mx-auto bg-mj-100 rounded-full flex items-center justify-center text-mj-600 mb-6">
//                          {item.icon}
//                        </div>
//                        <h3 className="text-xl font-bold text-navy-900 mb-3">{item.title}</h3>
//                        <p className="text-gray-600">{item.desc}</p>
//                     </div>
//                   </StaggerItem>
//                 ))}
//              </StaggerContainer>
//           </div>
//         </Reveal>

//         {/* Strategic Roadmap Timeline */}
//         <div className="max-w-4xl mx-auto">
//           <Reveal>
//             <h3 className="text-3xl font-serif font-bold text-navy-900 mb-10 text-center">Strategic Roadmap</h3>
//           </Reveal>
//           <div className="space-y-8 pl-4 border-l-2 border-mj-200 ml-4 md:ml-0">
//               {[
//                 { time: 'Q3 2025', status: 'Completed', title: 'Inception in Chennai', desc: 'Started operations in Guduvanchery with a core team of 5 HR specialists focused on domestic IT recruitment.' },
//                 { time: 'Q4 2025', status: 'Completed', title: 'Middle East Expansion', desc: 'Secured first major contract for healthcare staffing in UAE, marking our entry into international recruitment.' },
//                 { time: 'Q1 2026', status: 'In Progress', title: 'IT Training Division', desc: 'Launching corporate training wing for Java Full Stack and Python upskilling.' },
//                 { time: 'Q2 2026', status: 'Planned', title: 'Digital Transformation', desc: 'Implementation of AI-driven candidate matching and virtual interview platforms.' },
//                 { time: 'Q3 2026', status: 'Planned', title: 'European Markets', desc: 'Expanding operations to Germany and Poland for skilled migration.' }
//               ].map((item, idx) => (
//                 <Reveal key={idx} delay={idx * 0.1}>
//                   <div className="relative pl-8 md:pl-12">
//                     <div className={`absolute -left-[9px] top-1 w-5 h-5 rounded-full border-4 border-white shadow-sm z-10 ${item.status === 'Completed' ? 'bg-mj-600' : 'bg-navy-400'}`}></div>
//                     <div className="flex flex-col md:flex-row md:items-start gap-2 md:gap-6">
//                        <div className="flex flex-col md:w-32 flex-shrink-0">
//                           <span className={`font-bold text-xl ${item.status === 'Completed' ? 'text-mj-600' : 'text-navy-600'}`}>{item.time}</span>
//                           <span className="text-xs font-bold uppercase tracking-wider text-gray-400 mt-1">{item.status}</span>
//                        </div>
//                        <div>
//                           <h4 className="text-xl font-bold text-navy-900">{item.title}</h4>
//                           <p className="text-gray-600 mt-1">{item.desc}</p>
//                        </div>
//                     </div>
//                   </div>
//                 </Reveal>
//               ))}
//           </div>
//         </div>

//       </div>
//     </div>
//   );
// };

// export default About;



import React from 'react';
import { motion } from 'framer-motion';
import { Target, Compass, Heart, Award, Users, Globe, Rocket } from 'lucide-react';

const About = () => {
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="pt-28 pb-24 bg-white relative overflow-hidden" 
    >
      {/* Background Decoration */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-mj-50 rounded-full blur-3xl -translate-y-1/2 translate-x-1/4 opacity-50"></div>

      <div className="container mx-auto px-6 relative z-10">
        {/* Hero Section */}
        <div className="text-center mb-20 max-w-4xl mx-auto">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-mj-100 text-mj-800 rounded-full text-xs font-bold tracking-widest uppercase mb-6">
            <Rocket size={14} /> Established 2025
          </div>
          <h1 className="text-5xl md:text-6xl font-serif font-bold text-navy-900 mb-8 leading-tight">
            We Are The Future of <br/><span className="text-mj-500">Workforce Excellence</span>
          </h1>
          <p className="text-xl text-gray-600 leading-relaxed">
            Headquartered in Guduvanchery, Chennai, MJ Global Together is a new-age workforce solutions and IT training firm born in the digital era. We don't just fill positions; we engineer careers for the future.
          </p>
        </div>

        {/* Vision & Mission Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-24">
          <motion.div 
            whileHover={{ y: -5 }}
            className="bg-navy-900 text-white p-10 rounded-3xl relative overflow-hidden shadow-xl"
          >
             <div className="absolute top-0 right-0 w-40 h-40 bg-mj-500 rounded-full blur-3xl opacity-20 -translate-y-1/2 translate-x-1/2"></div>
             <Compass size={48} className="text-mj-400 mb-6" />
             <h2 className="text-3xl font-serif font-bold mb-4">Our Vision</h2>
             <p className="text-navy-100 text-lg leading-relaxed">
               To be the world's most trusted partner for talent and technology, creating a borderless ecosystem where skilled professionals find their perfect role, regardless of geography.
             </p>
          </motion.div>

          <motion.div 
            whileHover={{ y: -5 }}
            className="bg-mj-50 text-navy-900 p-10 rounded-3xl border border-mj-100 relative overflow-hidden shadow-lg"
          >
             <Target size={48} className="text-mj-600 mb-6" />
             <h2 className="text-3xl font-serif font-bold mb-4">Our Mission</h2>
             <p className="text-gray-700 text-lg leading-relaxed">
               To empower individuals through ethical recruitment and advanced technical training, while enabling organizations to build diverse, resilient, and high-performing teams through precision matchmaking.
             </p>
          </motion.div>
        </div>

        {/* Main Narrative Content */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start mb-24">
          <div className="relative">
             <motion.div 
               initial={{ opacity: 0, x: -20 }}
               whileInView={{ opacity: 1, x: 0 }}
               viewport={{ once: true }}
               className="relative z-10 rounded-3xl overflow-hidden shadow-2xl"
             >
                <img src="https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=2069" alt="Our Team in Chennai" className="w-full h-auto object-cover" />
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-8 text-white">
                  <p className="font-bold text-lg">Our Chennai Headquarters</p>
                  <p className="text-sm opacity-80">The hub of our global operations</p>
                </div>
             </motion.div>
             {/* Decorative Elements */}
             <div className="absolute -bottom-6 -right-6 w-full h-full border-2 border-mj-200 rounded-3xl -z-10"></div>
          </div>

          <div>
            <h2 className="text-mj-500 font-bold tracking-widest uppercase text-sm mb-4">Who We Are</h2>
            <h3 className="text-4xl font-serif font-bold text-navy-900 mb-6">Born Digital. Built for Speed.</h3>
            
            <div className="space-y-6 text-gray-600 text-lg leading-relaxed">
              <p>
                MJ Global Together was founded in 2025 with a singular vision: <strong>To modernize the traditional recruitment landscape.</strong> Unburdened by legacy systems, we leverage the latest AI tools and training methodologies from day one.
              </p>
              <p>
                We recognized a gap in the market: the disconnect between rapid technological advancement and traditional hiring practices. Our firm bridges this by integrating advanced IT training directly with placement services.
              </p>
              <p>
                Whether it's deploying skilled manpower to the Middle East or upskilling the next generation of Full Stack Developers, our approach is fresh, agile, and strictly results-oriented.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-6 mt-10">
               <div className="p-4 bg-gray-50 rounded-xl border-l-4 border-mj-500">
                  <h4 className="font-bold text-navy-900 mb-1">ISO Compliant</h4>
                  <p className="text-sm text-gray-500">Modern Quality Standards</p>
               </div>
               <div className="p-4 bg-gray-50 rounded-xl border-l-4 border-navy-500">
                  <h4 className="font-bold text-navy-900 mb-1">Govt. Registered</h4>
                  <p className="text-sm text-gray-500">Ministry of External Affairs</p>
               </div>
            </div>
          </div>
        </div>

        {/* Philosophy Section */}
        <div className="bg-navy-50 rounded-3xl p-10 md:p-16 mb-20">
           <div className="text-center mb-12">
             <h2 className="text-3xl font-serif font-bold text-navy-900 mb-4">The MJ Philosophy</h2>
             <p className="text-gray-600 max-w-2xl mx-auto">
               We believe in the "Human" in Human Resources. Our methodology is driven by three core pillars that define every interaction.
             </p>
           </div>

           <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                {
                  icon: <Users size={32} />,
                  title: "People First",
                  desc: "We look beyond resumes. We assess personality, cultural fit, and long-term aspirations to ensure sustainable placements."
                },
                {
                  icon: <Award size={32} />,
                  title: "Excellence Driven",
                  desc: "We maintain rigorous standards. From candidate screening to technical training curricula, we never compromise on quality."
                },
                {
                  icon: <Heart size={32} />,
                  title: "Empathy Led",
                  desc: "Relocation and career changes are life events. We provide emotional and logistical support throughout the journey."
                }
              ].map((item, idx) => (
                <div key={idx} className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-md transition-shadow text-center">
                   <div className="w-16 h-16 mx-auto bg-mj-100 rounded-full flex items-center justify-center text-mj-600 mb-6">
                     {item.icon}
                   </div>
                   <h3 className="text-xl font-bold text-navy-900 mb-3">{item.title}</h3>
                   <p className="text-gray-600">{item.desc}</p>
                </div>
              ))}
           </div>
        </div>

        {/* Timeline */}
        <div className="max-w-4xl mx-auto">
          <h3 className="text-3xl font-serif font-bold text-navy-900 mb-10 text-center">Strategic Roadmap</h3>
          <div className="space-y-8 pl-4 border-l-2 border-mj-200 ml-4 md:ml-0">
              {[
                { time: 'Q3 2025', status: 'Completed', title: 'Inception in Chennai', desc: 'Started operations in Guduvanchery with a core team of 5 HR specialists focused on domestic IT recruitment.' },
                { time: 'Q4 2025', status: 'Completed', title: 'Middle East Expansion', desc: 'Secured first major contract for healthcare staffing in UAE, marking our entry into international recruitment.' },
                { time: 'Q1 2026', status: 'In Progress', title: 'IT Training Division', desc: 'Launching corporate training wing for Java Full Stack and Python upskilling.' },
                { time: 'Q2 2026', status: 'Planned', title: 'Digital Transformation', desc: 'Implementation of AI-driven candidate matching and virtual interview platforms.' },
                { time: 'Q3 2026', status: 'Planned', title: 'European Markets', desc: 'Expanding operations to Germany and Poland for skilled migration.' }
              ].map((item, idx) => (
                <motion.div 
                  key={idx} 
                  className="relative pl-8 md:pl-12"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                >
                  <div className={`absolute -left-[9px] top-1 w-5 h-5 rounded-full border-4 border-white shadow-sm z-10 ${item.status === 'Completed' ? 'bg-mj-600' : 'bg-navy-400'}`}></div>
                  <div className="flex flex-col md:flex-row md:items-start gap-2 md:gap-6">
                     <div className="flex flex-col md:w-32 flex-shrink-0">
                        <span className={`font-bold text-xl ${item.status === 'Completed' ? 'text-mj-600' : 'text-navy-600'}`}>{item.time}</span>
                        <span className="text-xs font-bold uppercase tracking-wider text-gray-400 mt-1">{item.status}</span>
                     </div>
                     <div>
                        <h4 className="text-xl font-bold text-navy-900">{item.title}</h4>
                        <p className="text-gray-600 mt-1">{item.desc}</p>
                     </div>
                  </div>
                </motion.div>
              ))}
          </div>
        </div>

      </div>
    </motion.div>
  );
};

export default About;