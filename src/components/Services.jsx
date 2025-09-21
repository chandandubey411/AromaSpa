import React from "react";
import servicebg from "../assets/images/servicebg.jpg";
import message from "../assets/images/message.png";
import facial from "../assets/images/facial.png";
import scrub from "../assets/images/bodyscrubs.png";
import yoga from "../assets/images/yoga.png";
import padicure from "../assets/images/padicure.png";
import tea from "../assets/images/tea.png";

const Services = () => {
  return (
    <div className="bg-[#F2E9E4] md:px-[13.5vw] flex justify-center">
      <div className="rounded-xl">
        <div className="flex justify-center items-center h-[200px] ">
          <div
            className="bg-cover bg-center h-full w-full flex flex-col justify-center items-center rounded-t-xl"
            style={{
              backgroundImage: `url(${servicebg})`,
            }}
          >
            <h1 className="text-7xl text-[#4CA1A3] font-serif">Our Services</h1>
          </div>
        </div>
        <div className="bg-slate-100 flex justify-center items-center flex-col py-7 gap-10 ">
          <div className="flex flex-wrap items-center justify-center gap-24">
            <div className="w-[350px] h-[250px] flex flex-col items-center p-3 border rounded-md bg-[#F2E9E4]">
              <img src={message} alt="" className="w-20 h-20 rounded-full " />
              <h2 className="text-3xl text-[#4CA1A3]">Massage Tharapy</h2>
              <p className="text-[#3B3B3B] text-2xl">
                Relaxing full body and targeted massages
              </p>
              <p className="text-[#3B3B3B]">Starting from 1500</p>
            </div>
            <div className="w-[350px] h-[250px] flex flex-col items-center p-3 border rounded-md bg-[#F2E9E4]">
              <img src={facial} alt="" className="w-16 h-16 rounded-full " />
              <h2 className="text-3xl text-[#4CA1A3]">Facial Treatments</h2>
              <p className="text-[#3B3B3B] text-2xl">
                Rejuvaan your face with custom facial
              </p>
              <p className="text-[#3B3B3B]">Starting From 1000</p>
            </div>
            <div className="w-[350px] h-[250px] flex flex-col items-center p-3 border rounded-md bg-[#F2E9E4]">
              <img src={scrub} alt="" className="w-16 h-16 rounded-full " />
              <h2 className="text-3xl text-[#4CA1A3]">Body Scrubs & Wraps</h2>
              <p className="text-[#3B3B3B] text-2xl">
                Exfoliating treatments for radiant skin
              </p>
              <p className="text-[#3B3B3B]">Starting From 2000</p>
            </div>
            <div className="w-[350px] h-[250px] flex flex-col items-center p-3 border rounded-md bg-[#F2E9E4]">
              <img src={yoga} alt="" className="w-16 h-16 rounded-full " />
              <h2 className="text-3xl text-[#4CA1A3]">Yoga and Meditation</h2>
              <p className="text-[#3B3B3B] text-2xl">
                Find inner piece for flexibility
              </p>
              <p className="text-[#3B3B3B]">Starting From 1000</p>
            </div>
            <div className="w-[350px] h-[250px] flex flex-col items-center p-3 border rounded-md bg-[#F2E9E4]">
              <img src={padicure} alt="" className="w-16 h-16 rounded-full " />
              <h2 className="text-3xl text-[#4CA1A3]">Manicures & Pedicures</h2>
              <p className="text-[#3B3B3B] text-2xl">Pamper hands & feet</p>
              <p className="text-[#3B3B3B]">Starting From 700</p>
            </div>
            <div className="w-[350px] h-[250px] flex flex-col items-center p-3 border rounded-md bg-[#F2E9E4]">
              <img src={tea} alt="" className="w-16 h-16 rounded-full " />
              <h2 className="text-3xl text-[#4CA1A3]">Aroma Tea Ceremoney</h2>
              <p className="text-[#3B3B3B] text-2xl">
                Tracdistional herbal teas & relaxation
              </p>
              <p className="text-[#3B3B3B]">Starting From 400</p>
            </div>
          </div>
          <button className='text-2xl font-normal px-2 py-2 bg-[#4CA1A3] text-white rounded-md'><a href="tel:+919599640720">Contact Us</a></button>
        </div>
      </div>
    </div>
  );
};

export default Services;
