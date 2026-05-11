import React, { useEffect, useRef } from "react";

const ClientMarquee = () => {
  const clientLogos = [
    "./brands/casio.png",
    "./brands/amazon_vector.png",
    "./brands/moonstar.png",
    "./brands/randstad.png",
    "./brands/star.png",
    "./brands/start_people.png",
    "./brands/amazon.png",
  ];

  const trackRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      let speed = 25 - scrollY * 0.02;
      if (speed < 8) speed = 8;
      if (speed > 30) speed = 30;

      if (trackRef.current) {
        trackRef.current.style.setProperty("--speed", `${speed}s`);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <section className="py-12 bg-[#f1f4f5]  overflow-hidden">
      {/* Small Minimal Header */}
      <div className="flex flex-col items-center mb-10">
        <h2 className="text-gray-400 text-xs font-bold tracking-[0.3em] uppercase">
          Trusted Partners
        </h2>
        <div className="h-[1px] w-12 bg-blue-500 mt-2"></div>
      </div>

      <div className="relative flex items-center overflow-hidden">
        
        {/* Soft Side Fades */}
        <div className="pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-white to-transparent z-10" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-white to-transparent z-10" />

        {/* MARQUEE TRACK */}
        <div 
          ref={trackRef} 
          className="flex animate-marquee items-center gap-12 whitespace-nowrap"
          style={{ "--speed": "10s" }}
        >
          {/* Mapping twice for infinite effect */}
          {[...clientLogos, ...clientLogos].map((logo, i) => (
            <div key={i} className="flex-shrink-0 px-4">
              <img
                src={logo}
                alt="client"
                /* 
                  Color logic: 
                  - grayscale-[0.4]: Halka color thakbe (modern look)
                  - opacity-70: Ektu translucent
                  - hover: Full color (grayscale-0) & bright (opacity-100)
                */
                className="h-8 md:h-8 w-auto object-contain grayscale-0 opacity-100 hover:grayscale-0 hover:opacity-100 transition-all duration-500 cursor-pointer transform "
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ClientMarquee;