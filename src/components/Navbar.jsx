import React, { useState } from "react";
import logo from "../assets/images/logo.png";
import { NavLink } from "react-router-dom";
import { FiMenu, FiX } from "react-icons/fi"; // install react-icons if not already

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="bg-[#A8D5BA]">
      <div className="flex justify-between items-center py-3 px-7">
        {/* Logo */}
        <div>
          <img src={logo} alt="Logo" className="h-16 md:h-20" />
        </div>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center text-xl font-normal space-x-12 text-[#3B3B3B]">
          {[
            { to: "/", text: "Home" },
            { to: "/about", text: "About" },
            { to: "/services", text: "Services" },
            { to: "/gallery", text: "Gallery" },
            { to: "/offers", text: "Offers" },
            { to: "/contact", text: "Contact" },
          ].map((link, idx) => (
            <div
              key={idx}
              className="flex flex-col items-center w-max group"
            >
              <NavLink to={link.to}>{link.text}</NavLink>
              <div className="h-1 w-full bg-[#4CA1A3] hidden group-hover:block"></div>
            </div>
          ))}
        </div>

        {/* Desktop Contact Button */}
        <div className="hidden md:block">
          <a
            href="tel:+919599640720"
            className="text-xl font-normal px-4 py-2 bg-[#4CA1A3] text-white rounded-md"
          >
            Contact Us
          </a>
        </div>

        {/* Mobile Toggle Button */}
        <div className="md:hidden">
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="text-3xl text-[#3B3B3B]"
          >
            {isOpen ? <FiX /> : <FiMenu />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden flex flex-col items-center text-lg font-normal space-y-4 pb-4 text-[#3B3B3B]">
          {[
            { to: "/", text: "Home" },
            { to: "/about", text: "About" },
            { to: "/services", text: "Services" },
            { to: "/gallery", text: "Gallery" },
            { to: "/offers", text: "Offers" },
            { to: "/contact", text: "Contact" },
          ].map((link, idx) => (
            <NavLink
              key={idx}
              to={link.to}
              onClick={() => setIsOpen(false)}
              className="w-full text-center py-2 hover:bg-[#4CA1A3] hover:text-white rounded-md"
            >
              {link.text}
            </NavLink>
          ))}

          <a
            href="tel:+919599640720"
            className="mt-2 text-xl font-normal px-4 py-2 bg-[#4CA1A3] text-white rounded-md"
          >
            Contact Us
          </a>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
