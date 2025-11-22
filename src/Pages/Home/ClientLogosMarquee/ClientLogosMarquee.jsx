import React from "react";
import Marquee from "react-fast-marquee";

import logo1 from "../../../assets/brands/start-people 1.png";
import logo2 from "../../../assets/brands/amazon_vector.png";
import logo3 from "../../../assets/brands/casio.png";
import logo4 from "../../../assets/brands/moonstar.png";
import logo5 from "../../../assets/brands/randstad.png";
import logo6 from "../../../assets/brands/start.png";
import logo7 from "../../../assets/brands/amazon.png";

const logos = [logo1, logo2, logo3, logo4, logo5, logo6, logo7];

const ClientLogosMarquee = () => {
  return (
   <section className="py-16 pt-8 bg-[#E4F4B1]">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-2xl font-bold text-center mb-8">Trusted By</h2>
        <Marquee gradient={false} speed={50}>
          {logos.map((logo, index) => (
            <div key={index} className="mx-8 flex items-center">
              <img
                src={logo}
                alt={`client-${index}`}
                className="h-6 w-auto object-contain"
              />
            </div>
          ))}
        </Marquee>
      </div>
    </section>
  )
}

export default ClientLogosMarquee