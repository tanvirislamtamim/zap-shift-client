import React from 'react';

const HowItWorksSection = () => {
  // Prityekti card-er data array-te rakha hoyeche content consistent rakhar jonno.
  const steps = [
    {
      title: 'Booking Pick & Drop',
      description: 'From personal packages to business shipments — we deliver on time, every time.',
      icon: (
        // Truck icon with location pin
        <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="text-[#023136]">
          <path d="M10 17h4v1.5a1.5 1.5 0 0 1-3 0V17Z"></path>
          <path d="M14 17h6v-6.5a1.5 1.5 0 0 0-1.5-1.5H16"></path>
          <path d="M16 9V5.5A1.5 1.5 0 0 0 14.5 4h-1"></path>
          <path d="M4 17h6v-6.5a1.5 1.5 0 0 1 1.5-1.5H13V4"></path>
          <path d="M13 4a1.5 1.5 0 0 1 1.5-1.5h1"></path>
          <circle cx="9" cy="18" r="1.5"></circle>
          <circle cx="15" cy="18" r="1.5"></circle>
          <path d="M18.5 10.5V11"></path>
          <circle cx="12" cy="7" r="3"></circle>
          <path d="M12 9a1 1 0 1 1 0-2"></path>
        </svg>
      )
    },
    {
      title: 'Cash On Delivery',
      description: 'From personal packages to business shipments — we deliver on time, every time.',
      icon: (
        // Truck icon with dollar sign
        <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="text-[#023136]">
          <path d="M10 17h4v1.5a1.5 1.5 0 0 1-3 0V17Z"></path>
          <path d="M14 17h6v-6.5a1.5 1.5 0 0 0-1.5-1.5H16"></path>
          <path d="M16 9V5.5A1.5 1.5 0 0 0 14.5 4h-1"></path>
          <path d="M4 17h6v-6.5a1.5 1.5 0 0 1 1.5-1.5H13V4"></path>
          <path d="M13 4a1.5 1.5 0 0 1 1.5-1.5h1"></path>
          <circle cx="9" cy="18" r="1.5"></circle>
          <circle cx="15" cy="18" r="1.5"></circle>
          <path d="M18.5 10.5V11"></path>
          <path d="M12 4v6"></path>
          <path d="M10 6h4"></path>
          <path d="M10 8h4"></path>
        </svg>
      )
    },
    {
      title: 'Delivery Hub',
      description: 'From personal packages to business shipments — we deliver on time, every time.',
      icon: (
        // Truck icon with location pin
        <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="text-[#023136]">
          <path d="M10 17h4v1.5a1.5 1.5 0 0 1-3 0V17Z"></path>
          <path d="M14 17h6v-6.5a1.5 1.5 0 0 0-1.5-1.5H16"></path>
          <path d="M16 9V5.5A1.5 1.5 0 0 0 14.5 4h-1"></path>
          <path d="M4 17h6v-6.5a1.5 1.5 0 0 1 1.5-1.5H13V4"></path>
          <path d="M13 4a1.5 1.5 0 0 1 1.5-1.5h1"></path>
          <circle cx="9" cy="18" r="1.5"></circle>
          <circle cx="15" cy="18" r="1.5"></circle>
          <path d="M18.5 10.5V11"></path>
          <circle cx="12" cy="7" r="3"></circle>
          <path d="M12 9a1 1 0 1 1 0-2"></path>
        </svg>
      )
    },
    {
      title: 'Booking SME & Corporate',
      description: 'From personal packages to business shipments — we deliver on time, every time.',
      icon: (
        // Truck icon with location pin
        <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="text-[#023136]">
          <path d="M10 17h4v1.5a1.5 1.5 0 0 1-3 0V17Z"></path>
          <path d="M14 17h6v-6.5a1.5 1.5 0 0 0-1.5-1.5H16"></path>
          <path d="M16 9V5.5A1.5 1.5 0 0 0 14.5 4h-1"></path>
          <path d="M4 17h6v-6.5a1.5 1.5 0 0 1 1.5-1.5H13V4"></path>
          <path d="M13 4a1.5 1.5 0 0 1 1.5-1.5h1"></path>
          <circle cx="9" cy="18" r="1.5"></circle>
          <circle cx="15" cy="18" r="1.5"></circle>
          <path d="M18.5 10.5V11"></path>
          <circle cx="12" cy="7" r="3"></circle>
          <path d="M12 9a1 1 0 1 1 0-2"></path>
        </svg>
      )
    },
  ];

  return (
    <div className="bg-[#f1f4f5] py-20 px-6 md:px-12">
      <div className="max-w-7xl mx-auto">
        {/* Section Heading */}
        <h2 className="text-3xl md:text-4xl font-bold text-[#023136] mb-12">
          How it Works
        </h2>

        {/* Card Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <div 
              key={index} 
              className="bg-white p-10 rounded-2xl shadow-sm hover:shadow-lg transition-shadow duration-300 ease-in-out"
            >
              {/* Icon Container */}
              <div className="mb-8">
                {step.icon}
              </div>

              {/* Card Title */}
              <h3 className="text-xl md:text-2xl font-semibold text-black mb-4 leading-tight">
                {step.title}
              </h3>

              {/* Card Description */}
              <p className="text-base text-gray-600 leading-relaxed">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default HowItWorksSection;