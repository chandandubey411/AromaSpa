import React from "react";
import about from "../assets/images/about.png";

const About = () => {
  return (
    <div className="bg-[#F2E9E4] flex flex-col items-center py-10">
      <h1 className="text-6xl text-[#4CA1A3] font-serif">
        Welcome To Aroma Spa
      </h1>
      <div className="flex flex-col md:flex-row items-start gap-20 p-10 bg-white rounded-xl mt-5">
        <div>
          <img src={about} alt="" className="md:w-[700px] h-auto rounded-lg" />
        </div>
        <div className="text-[#3B3B3B] md:w-[30vw] text-xl space-y-10">
          <h2 className="text-4xl text-[#4CA1A3] font-serif">
            Our Philosophy & Expertise
          </h2>
          <p>
            At Aroma Spa, we believe that true wellness comes from harmony
            between mind, body, and spirit. Through the gentle power of touch,
            soothing aromas, and personalized care, we create an environment
            where stress melts away and natural healing begins. Our holistic
            treatments are designed not just for relaxation, but for
            long-lasting vitality, balance, and rejuvenation. Every visit is a
            step towards a healthier, calmer, and more radiant you.
          </p>
          <p>
            Our certified therapists bring years of training and expertise, each
            with a unique specialization to meet different wellness needs. From
            soothing massages that relieve stress and tension, to advanced
            therapies designed for deep relaxation and rejuvenation, every
            session is carefully tailored to the guest. Their compassionate
            approach, combined with professional techniques, ensures that every
            visitor receives not just a treatment, but a complete wellness
            experience that restores balance to body and mind.
          </p>
          <p>A commitment to your peace.</p>
          <div className="border border-[#C1A057] p-3 mt-10 bg-[#FAF9F6] rounded-lg">
            <p className="text-[#3B3B3B] text-lg ">
              "A true osais of calm. I felt renewed"-sarah k
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
