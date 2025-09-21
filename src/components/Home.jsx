import React from "react";
import homebg from '../assets/images/homebg.jpg'

const Home = () => {
  return (
    <div className="flex justify-center items-center h-screen">
      <div
        className="bg-cover bg-center h-full w-full flex flex-col justify-center items-baseline"
        style={{
          backgroundImage: `url(${homebg})`,
        }}
      >
        <div className="pl-[10vw] text-left space-y-6">
          <h1 className="text-6xl text-[#4CA1A3] font-bold">WELCOME TO AROMA SPA</h1>
          <p className="text-4xl text-[#3B3B3B]">Relax Reguivaate Renew</p>
          <div>
          <button className='text-2xl font-normal px-2 py-2 bg-[#4CA1A3] text-white rounded-md'><a href="tel:+919599640720">Contact Us</a></button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
