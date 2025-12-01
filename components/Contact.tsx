import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, MessageCircle, AlertCircle, CheckCircle, ChevronDown, ChevronUp } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const FAQS = [
  {
    question: "How do I apply for jobs through MJ Global?",
    answer: "You can browse our latest openings on the Services page or simply send us your CV through the contact form above. Our recruitment team in Chennai reviews every application and will contact you if your profile matches an open position."
  },
  {
    question: "Do you charge candidates for job placement?",
    answer: "No, MJ Global Together does not charge candidates for domestic job placements within India. For international placements, specific processing fees may apply depending on the destination country's regulations, which will be transparently discussed upfront."
  },
  {
    question: "How long does the international visa process take?",
    answer: "The timeline varies significantly by country and visa type. Generally, it can take anywhere from 4 weeks to 6 months. Our team will provide a realistic timeline based on your specific case."
  },
  {
    question: "Do you offer support after I arrive in a new country?",
    answer: "Yes! We pride ourselves on our post-arrival support. We assist with airport pickups, finding accommodation, and setting up local essentials like bank accounts and SIM cards to ensure you settle in comfortably."
  },
  {
    question: "What IT training courses do you offer?",
    answer: "We offer comprehensive training in Full Stack Development (Java/MERN), Data Science, Cloud Computing (AWS/Azure), and Software Testing. All our courses include real-time projects and placement assistance."
  }
];

interface FormErrors {
  name?: string;
  email?: string;
  phone?: string;
  message?: string;
}

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    type: 'Job Seeker',
    message: ''
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success'>('idle');
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const validate = (): boolean => {
    const newErrors: FormErrors = {};
    let isValid = true;

    if (!formData.name.trim()) {
      newErrors.name = 'Full name is required';
      isValid = false;
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email address is required';
      isValid = false;
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
      isValid = false;
    }

    if (!formData.phone.trim()) {
      newErrors.phone = 'Phone number is required';
      isValid = false;
    } else if (!/^[+]?[(]?[0-9]{3}[)]?[-\s.]?[0-9]{3}[-\s.]?[0-9]{4,6}$/.test(formData.phone)) {
      newErrors.phone = 'Please enter a valid phone number';
      isValid = false;
    }

    if (!formData.message.trim()) {
      newErrors.message = 'Please enter your message';
      isValid = false;
    }

    setErrors(newErrors);
    return isValid;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
    // Clear error when user starts typing
    if (errors[name as keyof FormErrors]) {
      setErrors({ ...errors, [name]: undefined });
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validate()) return;

    setStatus('submitting');
    
    // Simulate API call
    setTimeout(() => {
      setStatus('success');
      setFormData({ name: '', email: '', phone: '', type: 'Job Seeker', message: '' });
    }, 1500);
  };

  const toggleFaq = (index: number) => {
    setOpenFaqIndex(openFaqIndex === index ? null : index);
  };

  const resetForm = () => {
    setStatus('idle');
    setErrors({});
  };

  const openWhatsApp = () => {
    try {
      window.open("https://wa.me/919361801609", "_blank");
    } catch (e) {
      console.error("Navigation blocked", e);
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="pt-24 pb-16 md:pt-28 md:pb-24 bg-gray-50"
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10 md:mb-12">
           <h1 className="text-3xl md:text-4xl font-serif font-bold text-navy-900 mb-4">Contact Us</h1>
           <p className="text-gray-600 text-sm md:text-base">Visit our Chennai office or send us a message online.</p>
        </div>

        <div className="bg-white rounded-3xl shadow-xl overflow-hidden flex flex-col lg:flex-row border border-gray-100 mb-20">
          
          {/* Info Side */}
          <div className="bg-navy-900 text-white p-8 md:p-12 lg:w-2/5 flex flex-col justify-between relative overflow-hidden">
             <div className="relative z-10">
                <h3 className="text-2xl md:text-3xl font-serif font-bold mb-6">Get In Touch</h3>
                <p className="text-navy-100 mb-8 md:mb-12 text-sm md:text-base">Whether you're looking for a job, IT training, or staffing solutions, we're here to help.</p>
                
                <div className="space-y-6 md:space-y-8">
                  <div className="flex items-start gap-4">
                    <div className="bg-navy-800 p-3 rounded-lg"><MapPin className="text-mj-400" /></div>
                    <div>
                      <h5 className="font-bold text-lg">Visit Our Office</h5>
                      <p className="text-navy-100 text-sm">No:116 Radha Nagar,<br/>Guduvanchery - 603202,<br/>Tamil Nadu, India</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="bg-navy-800 p-3 rounded-lg"><Phone className="text-mj-400" /></div>
                    <div>
                      <h5 className="font-bold text-lg">Call Us</h5>
                      <p className="text-navy-100 text-sm">+91 93618 01609</p>
                      <p className="text-navy-200 text-xs mt-1">Mon-Sat, 9:30am - 6:30pm</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="bg-navy-800 p-3 rounded-lg"><Mail className="text-mj-400" /></div>
                    <div>
                      <h5 className="font-bold text-lg">Email Us</h5>
                      <p className="text-navy-100 text-sm">hello@mjglobaltogether.com</p>
                    </div>
                  </div>
                </div>
             </div>
             
             {/* Decorative Circles */}
             <div className="absolute bottom-[-50px] right-[-50px] w-48 h-48 bg-mj-600 rounded-full opacity-30 blur-2xl"></div>
             <div className="absolute top-[-50px] left-[-50px] w-32 h-32 bg-navy-700 rounded-full opacity-50 blur-2xl"></div>
          </div>

          {/* Form Side */}
          <div className="p-8 md:p-12 lg:w-3/5 relative min-h-[600px]">
             <AnimatePresence mode="wait">
               {status === 'success' ? (
                 <motion.div 
                   initial={{ opacity: 0, scale: 0.8 }}
                   animate={{ opacity: 1, scale: 1 }}
                   exit={{ opacity: 0 }}
                   className="absolute inset-0 flex flex-col items-center justify-center p-8 text-center"
                 >
                   <motion.div 
                     initial={{ scale: 0 }} 
                     animate={{ scale: 1 }} 
                     transition={{ type: "spring", stiffness: 200, damping: 10 }}
                     className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mb-6"
                   >
                     <CheckCircle className="w-12 h-12 text-green-600" />
                   </motion.div>
                   <h3 className="text-3xl font-serif font-bold text-navy-900 mb-4">Message Sent!</h3>
                   <p className="text-gray-600 mb-8 max-w-md">
                     Thank you for reaching out. A member of our Chennai team will review your message and get back to you within 24 hours.
                   </p>
                   <button 
                     onClick={resetForm}
                     className="px-8 py-3 bg-navy-900 text-white font-bold rounded-lg hover:bg-navy-800 transition-colors shadow-lg border-none cursor-pointer"
                   >
                     Send Another Message
                   </button>
                 </motion.div>
               ) : (
                 <motion.form 
                   initial={{ opacity: 0 }}
                   animate={{ opacity: 1 }}
                   exit={{ opacity: 0 }}
                   onSubmit={handleSubmit} 
                   className="space-y-6"
                 >
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                       <div>
                         <label className="block text-sm font-bold text-gray-700 mb-2">Full Name <span className="text-red-500">*</span></label>
                         <div className="relative">
                           <input 
                             type="text" 
                             name="name" 
                             value={formData.name} 
                             onChange={handleChange}
                             className={`w-full px-4 py-3 rounded-lg bg-gray-50 border ${errors.name ? 'border-red-500 bg-red-50' : 'border-gray-200'} focus:border-mj-500 focus:bg-white focus:ring-2 focus:ring-mj-200 outline-none transition-all`}
                             placeholder="John Doe"
                           />
                           {errors.name && <AlertCircle className="absolute right-3 top-3 text-red-500" size={18} />}
                         </div>
                         {errors.name && <p className="text-red-500 text-xs mt-1 ml-1">{errors.name}</p>}
                       </div>
                       <div>
                         <label className="block text-sm font-bold text-gray-700 mb-2">Phone Number <span className="text-red-500">*</span></label>
                         <div className="relative">
                           <input 
                             type="tel" 
                             name="phone" 
                             value={formData.phone} 
                             onChange={handleChange}
                             className={`w-full px-4 py-3 rounded-lg bg-gray-50 border ${errors.phone ? 'border-red-500 bg-red-50' : 'border-gray-200'} focus:border-mj-500 focus:bg-white focus:ring-2 focus:ring-mj-200 outline-none transition-all`}
                             placeholder="+91 98765 43210"
                           />
                           {errors.phone && <AlertCircle className="absolute right-3 top-3 text-red-500" size={18} />}
                         </div>
                         {errors.phone && <p className="text-red-500 text-xs mt-1 ml-1">{errors.phone}</p>}
                       </div>
                    </div>

                    <div>
                       <label className="block text-sm font-bold text-gray-700 mb-2">Email Address <span className="text-red-500">*</span></label>
                       <div className="relative">
                         <input 
                           type="text" 
                           name="email" 
                           value={formData.email} 
                           onChange={handleChange}
                           className={`w-full px-4 py-3 rounded-lg bg-gray-50 border ${errors.email ? 'border-red-500 bg-red-50' : 'border-gray-200'} focus:border-mj-500 focus:bg-white focus:ring-2 focus:ring-mj-200 outline-none transition-all`}
                           placeholder="john@example.com"
                         />
                         {errors.email && <AlertCircle className="absolute right-3 top-3 text-red-500" size={18} />}
                       </div>
                       {errors.email && <p className="text-red-500 text-xs mt-1 ml-1">{errors.email}</p>}
                    </div>

                    <div>
                       <label className="block text-sm font-bold text-gray-700 mb-2">What Are You Looking For?</label>
                       <select 
                         name="type" 
                         value={formData.type} 
                         onChange={handleChange}
                         className="w-full px-4 py-3 rounded-lg bg-gray-50 border border-gray-200 focus:border-mj-500 focus:bg-white focus:ring-2 focus:ring-mj-200 outline-none transition-all"
                       >
                         <option>Job Seeker (Domestic Placement)</option>
                         <option>Job Seeker (International Visa)</option>
                         <option>IT Training / Certification Course</option>
                         <option>Employer / Hiring Partner</option>
                         <option>Other Inquiry</option>
                       </select>
                    </div>

                    <div>
                       <label className="block text-sm font-bold text-gray-700 mb-2">Message <span className="text-red-500">*</span></label>
                       <div className="relative">
                         <textarea 
                           name="message" 
                           rows={4}
                           value={formData.message} 
                           onChange={handleChange}
                           className={`w-full px-4 py-3 rounded-lg bg-gray-50 border ${errors.message ? 'border-red-500 bg-red-50' : 'border-gray-200'} focus:border-mj-500 focus:bg-white focus:ring-2 focus:ring-mj-200 outline-none transition-all resize-none`}
                           placeholder="How can we help you?"
                         ></textarea>
                         {errors.message && <AlertCircle className="absolute right-3 top-3 text-red-500" size={18} />}
                       </div>
                       {errors.message && <p className="text-red-500 text-xs mt-1 ml-1">{errors.message}</p>}
                    </div>

                    <button 
                      type="submit" 
                      disabled={status === 'submitting'}
                      className={`w-full py-4 bg-navy-900 text-white font-bold rounded-lg hover:bg-navy-800 shadow-lg hover:shadow-xl transition-all flex items-center justify-center gap-2 border-none cursor-pointer ${status === 'submitting' ? 'opacity-70 cursor-wait' : ''}`}
                    >
                       {status === 'submitting' ? (
                         <>Sending...</>
                       ) : (
                         <>Send Message <Send size={18} /></>
                       )}
                    </button>

                    {/* WhatsApp Button */}
                    <div className="mt-8 pt-6 border-t border-gray-100">
                      <p className="text-center text-gray-500 mb-4 text-sm font-medium">Prefer to chat directly?</p>
                      <button
                        onClick={openWhatsApp}
                        type="button"
                        className="w-full py-4 bg-green-500 text-white font-bold rounded-lg hover:bg-green-600 shadow-lg hover:shadow-xl transition-all flex items-center justify-center gap-2 border-none cursor-pointer"
                      >
                        <MessageCircle size={22} className="fill-current" />
                        Chat on WhatsApp
                      </button>
                    </div>
                 </motion.form>
               )}
             </AnimatePresence>
          </div>
        </div>

        {/* FAQ Section */}
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-10">
            <h2 className="text-mj-500 font-bold tracking-widest uppercase text-sm mb-3">Common Questions</h2>
            <h3 className="text-3xl font-serif font-bold text-navy-900">Frequently Asked Questions</h3>
          </div>

          <div className="space-y-4">
            {FAQS.map((faq, index) => (
              <div 
                key={index}
                className="bg-white rounded-xl border border-gray-200 overflow-hidden transition-shadow hover:shadow-md"
              >
                <button
                  onClick={() => toggleFaq(index)}
                  className="w-full flex items-center justify-between p-6 text-left focus:outline-none bg-white border-none cursor-pointer"
                >
                  <span className="font-bold text-lg text-navy-900">{faq.question}</span>
                  {openFaqIndex === index ? (
                    <ChevronUp className="text-mj-500 flex-shrink-0 ml-4" />
                  ) : (
                    <ChevronDown className="text-gray-400 flex-shrink-0 ml-4" />
                  )}
                </button>
                
                <AnimatePresence>
                  {openFaqIndex === index && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      <div className="px-6 pb-6 text-gray-600 leading-relaxed border-t border-gray-50 pt-4">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default Contact;