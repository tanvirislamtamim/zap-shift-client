import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const FAQSection = () => {
  // Ekhane index track rakha hoy jate ekta khulle arekta bondho hoye jay
  const [openIndex, setOpenIndex] = useState(0);

  const faqs = [
    {
      question: "How does this posture corrector work?",
      answer: "A posture corrector works by providing support and gentle alignment to your shoulders, back, and spine, encouraging you to maintain proper posture throughout the day. Here's how it typically functions: A posture corrector works by providing support and gentle alignment to your shoulders."
    },
    {
      question: "Is it suitable for all ages and body types?",
      answer: "Yes, our posture corrector is designed with adjustable straps to fit various body sizes and shapes comfortably for both adults and teenagers."
    },
    {
      question: "Does it really help with back pain and posture improvement?",
      answer: "Absolutely. Regular use helps train your muscle memory, reducing the strain on your spine and significantly decreasing chronic back and neck pain."
    },
    {
      question: "Does it have smart features like vibration alerts?",
      answer: "This specific model focuses on physical support, but we do have a 'Pro Smart' version that includes sensor-based vibration alerts when you slouch."
    },
    {
      question: "How will I be notified when the product is back in stock?",
      answer: "You can sign up for our newsletter or click the 'Notify Me' button on the product page to receive an email alert as soon as it's available."
    }
  ];

  return (
    <div className="bg-[#f1f4f5] py-20 px-6 md:px-12 font-sans">
      <div className="max-w-4xl mx-auto">
        
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-[#013136] mb-4">
            Frequently Asked Question (FAQ)
          </h2>
          <p className="text-gray-500 text-sm md:text-base max-w-2xl mx-auto leading-relaxed">
            Enhance posture, mobility, and well-being effortlessly with Posture Pro. 
            Achieve proper alignment, reduce pain, and strengthen your body with ease!
          </p>
        </div>

        {/* FAQ Accordion List */}
        <div className="space-y-4">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            
            return (
              <div 
                key={index} 
                className={`rounded-2xl border transition-all duration-300 overflow-hidden ${
                  isOpen ? 'bg-[#e7f1f1] border-[#013136]/20' : 'bg-white border-transparent'
                }`}
              >
                {/* Question Header */}
                <button
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  className="w-full flex items-center justify-between p-6 text-left"
                >
                  <span className={`font-semibold text-base md:text-lg ${isOpen ? 'text-[#013136]' : 'text-gray-800'}`}>
                    {faq.question}
                  </span>
                  
                  {/* Arrow Icon with Rotation */}
                  <svg 
                    className={`w-5 h-5 transition-transform duration-300 ${isOpen ? 'rotate-180 text-[#013136]' : 'text-gray-400'}`} 
                    fill="none" 
                    viewBox="0 0 24 24" 
                    stroke="currentColor"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </button>

                {/* Animated Answer Section */}
                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: 'easeInOut' }}
                    >
                      <div className="px-6 pb-6 text-gray-600 text-sm md:text-base leading-relaxed border-t border-[#013136]/10 pt-4">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

        {/* "See More FAQ's" Button */}
        <div className="mt-12 flex justify-center">
          <button className="flex items-center gap-2 group">
            <div className="bg-[#d4f17a] text-[#013136] px-8 py-3 rounded-l-full font-bold text-sm transition-hover group-hover:bg-[#c4e463]">
              See More FAQ's
            </div>
            <div className="bg-[#1a1a1a] p-3.5 rounded-full -ml-3 z-10 text-white flex items-center justify-center transition-transform group-hover:rotate-45">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M7 17L17 7M17 7H7M17 7V17" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
          </button>
        </div>

      </div>
    </div>
  );
};

export default FAQSection;