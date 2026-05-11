import React from "react";
import ServiceCard from "./ServiceCard";
import { Services } from "./Services";

const ServicesSection = () => {
  return (
    <section className="py-16 bg-[#f1f4f5]  px-4 max-w-7xl mx-auto">
      {/* Heading */}
      <div className="text-center mb-10">
        <h2 className="text-3xl text-black font-bold">Our Services</h2>
        <p className="mt-3 text-gray-500 max-w-2xl mx-auto">
          Enjoy fast, reliable parcel delivery with real-time tracking and zero hassle.
          From personal packages to business shipments — we deliver on time, every time.
        </p>
      </div>

      {/* Grid */}
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {Services.map((service, index) => (
          <ServiceCard
            key={index}
            service={service}
          />
        ))}
      </div>
    </section>
  );
};

export default ServicesSection;