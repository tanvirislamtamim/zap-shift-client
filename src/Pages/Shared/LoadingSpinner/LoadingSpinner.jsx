import React from 'react';
import { motion } from 'framer-motion';

const LoadingSpinner = () => {
  const brandColor = "#CAEB66"; // Tomar deya lime-green color

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-[#0a0a0a]">
      {/* Outer Ring */}
      <div className="relative flex items-center justify-center">
        <motion.div
          className="w-20 h-20 border-4 border-r-transparent border-l-transparent rounded-full"
          style={{ 
            borderTopColor: brandColor, 
            borderBottomColor: `${brandColor}66` // 66 holo 40% opacity
          }}
          animate={{ rotate: 360 }}
          transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
        />
        
        {/* Inner Pulsing Circle */}
        <motion.div
          className="absolute w-12 h-12 rounded-full blur-[4px]"
          style={{ backgroundColor: brandColor }}
          animate={{ 
            scale: [1, 1.2, 1],
            opacity: [0.4, 0.8, 0.4]
          }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
        />
      </div>

      {/* Loading Text */}
      <motion.h2
        className="mt-8 text-xl font-bold tracking-[0.2em] uppercase"
        style={{ color: brandColor }}
        initial={{ opacity: 0 }}
        animate={{ opacity: [0.3, 1, 0.3] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
      >
        Loading
      </motion.h2>

      {/* Bottom Progress Bar */}
      <div className="w-48 h-1 mt-4 overflow-hidden bg-gray-800 rounded-full">
        <motion.div
          className="h-full"
          style={{ backgroundColor: brandColor }}
          initial={{ x: "-100%" }}
          animate={{ x: "100%" }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
        />
      </div>
    </div>
  );
};

export default LoadingSpinner;