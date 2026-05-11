import React from "react";

const features = [
  {
    id: 1,
    title: "Live Parcel Tracking",
    description: "Stay updated in real-time with our live parcel tracking feature. From pick-up to delivery, monitor your shipment's journey and get instant status updates for complete peace of mind.",
    icon: "/Benefit/Transit warehouse.png", 
  },
  {
    id: 2,
    title: "100% Safe Delivery",
    description: "We ensure your parcels are handled with the utmost care and delivered securely to their destination. Our reliable process guarantees safe and damage-free delivery every time.",
    icon: "/Benefit/Vector.png",
  },
  {
    id: 3,
    title: "24/7 Call Center Support",
    description: "Our dedicated support team is available around the clock to assist you with any questions, updates, or delivery concerns—anytime you need us.",
    icon: "/Benefit/Support.png",
  }
];

const Benefit = () => {
  return (
    <section className="bg-[#f1f4f5] py-16 px-4">
      <div className="max-w-5xl mx-auto space-y-6">
        {features.map((feature) => (
          <div 
            key={feature.id} 
            className="bg-white rounded-[2rem] p-8 md:p-12 flex flex-col md:flex-row items-center gap-10 shadow-sm border border-gray-100"
          >
            {/* Left Side: Illustration */}
            <div className="w-full md:w-1/3 flex justify-center items-center">
              <img 
                src={feature.icon} 
                alt={feature.title} 
                className="max-h-40 w-auto object-contain"
              />
            </div>

            {/* Middle: Dashed Divider (Hidden on Mobile) */}
            <div className="hidden md:block h-32 border-l-2 border-dashed border-gray-300 mx-2"></div>

            {/* Right Side: Content */}
            <div className="w-full md:w-2/3 text-center md:text-left">
              <h3 className="text-[#0a3d3d] text-2xl font-bold mb-4">
                {feature.title}
              </h3>
              <p className="text-gray-500 leading-relaxed text-sm md:text-base">
                {feature.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Benefit;