import React from 'react';
import { motion } from 'framer-motion';

// Custom Lotus Icon to match the brand logo feel
const LotusIcon = ({ size = 24, className = "" }: { size?: number, className?: string }) => (
  <svg 
    width={size} 
    height={size} 
    viewBox="0 0 24 24" 
    fill="currentColor" 
    className={className}
    xmlns="http://www.w3.org/2000/svg"
  >
    <path d="M12 2C12 2 14.5 7 14.5 11C14.5 14 12 16 12 16C12 16 9.5 14 9.5 11C9.5 7 12 2 12 2Z" />
    <path d="M16.5 6C16.5 6 16 10 14.5 13C13 16 12 16 12 16C12 16 17 19 20 16C23 13 22 9 16.5 6Z" opacity="0.8" />
    <path d="M7.5 6C7.5 6 8 10 9.5 13C11 16 12 16 12 16C12 16 7 19 4 16C1 13 2 9 7.5 6Z" opacity="0.8" />
    <path d="M12 22C12 22 15 20 18 18" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" fill="none"/>
    <path d="M12 22C12 22 9 20 6 18" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" fill="none"/>
    <path d="M12 16V22" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" fill="none"/>
  </svg>
);

export const FloatingElements = () => {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
      {/* Linear Gradient Backgrounds */}
      <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-mj-50/50 via-white to-navy-50/30 opacity-60" />
      
      {/* Abstract Linear Shapes */}
      <div className="absolute -top-20 -right-20 w-[800px] h-[800px] bg-gradient-to-bl from-mj-100/40 to-transparent transform rotate-12 blur-3xl" />
      <div className="absolute -bottom-40 -left-20 w-[600px] h-[600px] bg-gradient-to-tr from-navy-100/30 to-transparent transform -rotate-12 blur-3xl" />

      {/* Floating Lotus Flowers */}
      {/* Lotus 1 - Top Left */}
      <motion.div
        animate={{
          y: [0, -15, 0],
          scale: [1, 1.05, 1],
          opacity: [0.3, 0.5, 0.3],
        }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-[15%] left-[5%] text-mj-300"
      >
        <LotusIcon size={64} />
      </motion.div>

      {/* Lotus 2 - Middle Right */}
      <motion.div
        animate={{
          y: [0, 20, 0],
          rotate: [0, 5, -5, 0],
          opacity: [0.2, 0.4, 0.2],
        }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        className="absolute top-[40%] right-[8%] text-navy-200"
      >
        <LotusIcon size={96} />
      </motion.div>

      {/* Lotus 3 - Bottom Left */}
      <motion.div
        animate={{
          y: [0, -25, 0],
          scale: [1, 1.1, 1],
          opacity: [0.3, 0.6, 0.3],
        }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 2 }}
        className="absolute bottom-[10%] left-[15%] text-mj-400"
      >
        <LotusIcon size={48} />
      </motion.div>

       {/* Lotus 4 - Tiny accent */}
       <motion.div
        animate={{
          y: [0, -10, 0],
          rotate: [0, 10, 0],
        }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
        className="absolute top-[20%] right-[25%] text-mj-200/50"
      >
        <LotusIcon size={32} />
      </motion.div>
    </div>
  );
};