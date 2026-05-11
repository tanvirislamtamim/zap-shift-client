import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

// --- Icons & Components (Unchanged) ---
const QuoteIcon = () => (
  <svg width="34" height="26" viewBox="0 0 34 26" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M0 13C0 5.8203 5.8203 0 13 0H15V11H13C11.8954 11 11 11.8954 11 13V15H15V26H0V13Z" fill="#CDE2D8" />
    <path d="M19 13C19 5.8203 24.8203 0 32 0H34V11H32C30.8954 11 30 11.8954 30 13V15H34V26H19V13Z" fill="#CDE2D8" />
  </svg>
);

const UserAvatar = ({ color }) => (
  <div className={`w-12 h-12 rounded-full ${color}`} />
);

const testimonials = [
  {
    id: 1,
    name: 'Rasel Ahamed',
    title: 'CTO',
    feedback: 'A posture corrector works by providing support and gentle alignment to your shoulders, back, and spine.',
    avatarColor: 'bg-gray-300',
  },
  {
    id: 2,
    name: 'Awlad Hossin',
    title: 'Senior Product Designer',
    feedback: 'Enhance posture, mobility, and well-being effortlessly with Posture Pro. Achieve proper alignment and reduce pain.',
    avatarColor: 'bg-[#013136]',
  },
  {
    id: 3,
    name: 'Nasir Uddin',
    title: 'CEO',
    feedback: 'This device is a game-changer. My back pain is gone and I feel more confident every day.',
    avatarColor: 'bg-gray-400',
  },
  {
    id: 4,
    name: 'Tanvir Rahman',
    title: 'Front-end Developer',
    feedback: 'The UI/UX is smooth and the product quality is top-notch. Highly recommended for professionals.',
    avatarColor: 'bg-teal-600',
  }
];

const TestimonialCarousel = () => {
  const [index, setIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  // UseCallback to prevent unnecessary re-renders
  const nextStep = useCallback(() => {
    setIndex((prev) => (prev === testimonials.length - 1 ? 0 : prev + 1));
  }, []);

  const prevStep = useCallback(() => {
    setIndex((prev) => (prev === 0 ? testimonials.length - 1 : prev - 1));
  }, []);

  // 1. Auto-play Logic
  useEffect(() => {
    if (!isPaused) {
      const interval = setInterval(nextStep, 5000); // Change every 5 seconds
      return () => clearInterval(interval);
    }
  }, [nextStep, isPaused]);

  // 2. Keyboard Control Logic
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'ArrowLeft') prevStep();
      if (e.key === 'ArrowRight') nextStep();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [nextStep, prevStep]);

  return (
    <div className="bg-[#f1f4f5] py-20 px-4 overflow-hidden">
      <div className="max-w-6xl mx-auto flex flex-col items-center">
        
        <h2 className="text-3xl md:text-4xl font-bold text-[#013136] mb-12">
          What our customers are sayings
        </h2>

        {/* Carousel Window with Pause on Hover */}
        <div 
          className="relative w-full flex justify-center items-center h-[400px]"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={testimonials[index].id}
              initial={{ opacity: 0, x: 80 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -80 }}
              transition={{ duration: 0.4, ease: "easeOut" }}
              className="bg-white p-10 rounded-3xl shadow-xl max-w-lg w-full absolute cursor-grab active:cursor-grabbing"
            >
              <QuoteIcon />
              <p className="text-gray-700 text-lg my-6 leading-relaxed italic">
                "{testimonials[index].feedback}"
              </p>
              <div className="border-t border-dotted border-gray-200 pt-6 flex items-center gap-4">
                <UserAvatar color={testimonials[index].avatarColor} />
                <div>
                  <h4 className="font-bold text-[#013136]">{testimonials[index].name}</h4>
                  <p className="text-sm text-gray-500">{testimonials[index].title}</p>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Controls */}
        <div className="flex items-center gap-6 mt-10">
          <button 
            onClick={prevStep}
            aria-label="Previous Slide"
            className="w-12 h-12 rounded-full text-black bg-white shadow-md flex items-center justify-center hover:bg-gray-100 active:scale-90 transition transform"
          >
            ←
          </button>

          {/* Dynamic Pagination Dots */}
          <div className="flex gap-2">
            {testimonials.map((_, i) => (
              <button
                key={i}
                onClick={() => setIndex(i)}
                aria-label={`Go to slide ${i + 1}`}
                className={`h-2.5 rounded-full transition-all duration-300 ease-in-out ${
                  i === index ? 'w-8 bg-[#013136]' : 'w-2.5 bg-gray-300 hover:bg-gray-400'
                }`}
              />
            ))}
          </div>

          <button 
            onClick={nextStep}
            aria-label="Next Slide"
            className="w-12 h-12 rounded-full text-black bg-[#D4F17A] shadow-md flex items-center justify-center hover:bg-[#c2e065] active:scale-90 transition transform font-bold"
          >
            →
          </button>
        </div>
      </div>
    </div>
  );
};

export default TestimonialCarousel;