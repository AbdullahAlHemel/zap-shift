import React from "react";

const ServiceCard = ({service}) => {
    const { icon: Icon, title, description } = service;
  return (
    <div className="card bg-base-100 shadow-md hover:shadow-lg transition p-6 rounded-xl text-center">
      <div className="flex justify-center mb-4 text-primary text-4xl">
        <Icon />
      </div>
      <h3 className="text-lg font-semibold mb-2 text-white">{title}</h3>
      <p className="text-sm text-green-400">{description}</p>
    </div>
  );
};

export default ServiceCard;
