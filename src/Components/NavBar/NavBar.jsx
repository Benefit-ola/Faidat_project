import React from "react";
import { GiHamburgerMenu } from "react-icons/gi";
import { useState } from "react";
import { IoClose } from "react-icons/io5";
// import { Link } from 'react-router-dom';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div className=" fixed top-0 left-0 w-full  shadow-md z-50 transition-all duration-500 ease-in-out  bg-gradient-to-r from-orange-100 via-orange-200 to-orange-300 ">
      <div className="p-4 max-w-7xl mx-auto ">
        <div className="flex justify-between  m">
          <h2 className="font-bold text-2xl cursor-pointer">Faidat.<span className="text-orange-500">Dev</span></h2>

          <div
            className={`flex flex-col md:flex-row md:gap-6 items-center gap-4
  ${isOpen ? "block" : "hidden"} md:block`}
          >
            <ul className="flex flex-col gap-4 justify-between md:flex-row items-center ">
              <a href="#home">
                <li className="font-bold text-lg cursor-pointer transition-all duration-300 hover:text-orange-500 ease-in-out hover:scale-110">
                  Home
                </li>
              </a>
              <a href="#about">
                <li className="font-bold text-lg cursor-pointer transition-all duration-300 hover:text-orange-500 hover:scale-110">
                  About
                </li>
              </a>
               <a href="#services">
                <li className="font-bold text-lg cursor-pointer transition-all duration-300 hover:text-orange-500 hover:scale-110">
                  Services
                </li>
              </a>
              <a href="#skills">
                <li className="font-bold text-lg cursor-pointer transition-all duration-300 hover:text-orange-500 hover:scale-110">
                  Skills
                </li>
              </a>
              <a href="#project">
                <li className="font-bold text-lg cursor-pointer transition-all duration-300 hover:text-orange-500 hover:scale-110">
                  Project
                </li>
              </a>
              <a href="#contact">
                <li className="font-bold text-lg cursor-pointer transition-all duration-300 hover:text-orange-500 hover:scale-110">
                  Contact
                </li>
              </a>
            </ul>
          </div>
          <button className="md:hidden" onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? (
              <IoClose className="text-2xl" />
            ) : (
              <GiHamburgerMenu className="text-2xl" />
            )}
          </button>
        </div>
      </div>
      <hr className="text-gray-200" />
    </div>
  );
};

export default Navbar;
