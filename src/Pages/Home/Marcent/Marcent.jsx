import React from 'react';

const Marcent = () => {
  return (
    <div data-aos="zoom-in-up" className="bg-[#f1f4f5]  p-8 flex justify-center items-center min-h-screen">
      {/* Main Banner Container */}
      <div className="relative w-full max-w-6xl bg-[#03373D] rounded-[40px] p-12 md:p-16 flex flex-col md:flex-row items-center justify-between overflow-hidden">
        
        {/* Background Decorative Lines (Simplified representation) */}
        <div className="absolute top-0 right-0 w-1/2 h-full opacity-20 pointer-events-none">
          <svg viewBox="0 0 400 400" xmlns="http://www.w3.org/2000/svg">
            <path d="M0,100 Q150,50 400,150 T800,100" stroke="white" fill="transparent" strokeWidth="0.5" />
            <path d="M0,120 Q150,70 400,170 T800,120" stroke="white" fill="transparent" strokeWidth="0.5" />
          </svg>
        </div>

        {/* Text Content Area */}
        <div className="z-10 max-w-xl text-white">
          <h1 className="text-4xl md:text-5xl font-bold leading-tight mb-6">
            Merchant and Customer Satisfaction <br />
            is Our First Priority
          </h1>
          
          <p className="text-gray-300 text-sm md:text-base leading-relaxed mb-10 max-w-md">
            We offer the lowest delivery charge with the highest value along with 
            100% safety of your product. Pathao courier delivers your parcels in every 
            corner of Bangladesh right on time.
          </p>

          {/* Buttons */}
          <div className="flex flex-wrap gap-4">
            <button className="bg-[#C6E87A] text-[#03373D] px-8 py-3 rounded-full font-bold text-sm hover:bg-[#b5d669] transition-colors">
              Become a Merchant
            </button>
            <button className="border border-[#C6E87A] text-[#C6E87A] px-8 py-3 rounded-full font-bold text-sm hover:bg-[#C6E87A] hover:text-[#03373D] transition-all">
              Earn with ZapShift Courier
            </button>
          </div>
        </div>

        {/* Illustration Area */}
        <div className="mt-12 md:mt-0 z-10 opacity-80">
          {/* Replace this SVG with your actual line-art asset */}
          <svg width="350" height="250" viewBox="0 0 350 250" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M100 100L250 80L300 150L150 170L100 100Z" stroke="#C6E87A" strokeWidth="1.5" />
            <path d="M80 150L230 130L280 200L130 220L80 150Z" stroke="#C6E87A" strokeWidth="1.5" />
            <circle cx="250" cy="50" r="15" stroke="#C6E87A" strokeWidth="1.5" />
            <path d="M250 65V80" stroke="#C6E87A" strokeWidth="1.5" />
          </svg>
        </div>
      </div>
    </div>
  );
};

export default Marcent;