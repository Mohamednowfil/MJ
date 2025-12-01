import React, { useState } from 'react';

interface LogoProps {
  className?: string;
}

const Logo: React.FC<LogoProps> = ({ className }) => {
  
  const FALLBACK_LOGO = "https://ui-avatars.com/api/?name=MJ&background=7ab800&color=fff&size=128&rounded=true&bold=true";

  // Function to resolve the initial image path safely
  const getInitialSrc = () => {
    try {
       // Attempt to use URL constructor for bundler-resolved path.
       // This is the standard way to reference assets in ESM/Vite environments.
       // It resolves relative to the current module.
       return new URL('../logo.png', import.meta.url).href;
    } catch (err) {
       // If that fails (e.g. environment doesn't support import.meta.url), 
       // fallback to the path user specified in previous attempts
       return '/components/logo.png';
    }
  };

  const [imgSrc, setImgSrc] = useState(getInitialSrc());

  const handleError = () => {
    // If the bundler-resolved path or /components/ path failed
    if (imgSrc !== '/logo.png' && imgSrc !== FALLBACK_LOGO) {
      // Try the standard public root path
      setImgSrc('/logo.png'); 
    } 
    // If root path failed, switch to fallback
    else if (imgSrc === '/logo.png') {
      setImgSrc(FALLBACK_LOGO); 
    }
  };

  return (
    <img 
      src={imgSrc} 
      alt="MJ Global Together Logo" 
      className={className}
      onError={handleError}
    />
  );
};

export default Logo;


