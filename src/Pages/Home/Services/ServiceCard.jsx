import React from "react";

const ServiceCard = ({ service}) => {
  const { title, description, icon: Icon } = service;
  return (
    <div
      className="
        card bg-base-100 border border-base-200 shadow-md
        transition-all duration-300
        hover:shadow-xl hover:border-[#CAEB66]
        hover:-translate-y-1
      "
    >
      <div className="card-body items-start">
        
        {/* Icon */}
        <div className="text-3xl text-primary transition-colors duration-300 hover:text-[#CAEB66]">
          <Icon />
        </div>

        {/* Title */}
        <h2 className="card-title text-lg">
          {title}
        </h2>

        {/* Description */}
        <p className="text-sm text-gray-500 leading-relaxed">
          {description}
        </p>
      </div>
    </div>
  );
};

export default ServiceCard;