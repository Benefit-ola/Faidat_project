import React from "react";

import Button from "../../../share/Button";
import { FaArrowDown } from "react-icons/fa";
import { Typewriter } from "react-simple-typewriter";
import { heroimage } from "../Constant";

const HeroSection = () => {
  return (
    <>
      <div
        className=" flex justify-between w-full md:px-6 md:py-20  py-10  items-center gap-5 flex-col md:flex-col   lg:flex-row 
      "
      >
        <div className="p-9 w-full lg:w-1/2  space-y-4 text-center lg:text-left ">
          <h1 className="font-bold md:text-5xl text-2xl leading-tight  md:w-[35.5rem] w-[20rem] animate-pulse ">
            Hi, I'm <span className="text-orange-400 ">Olawuyi Faidat</span>
            <span className="inline-block origin-bottom-right animate-wave">
              👋
            </span>
          </h1>

          <p className="font-semibold text-2xl text-gray-700  animate-pulse">
            <span>
              <Typewriter
                words={["Frontend Developer", "Web Developer"]}
                loop={true}
                cursor
                cursorStyle="|"
                typeSpeed={70}
                deleteSpeed={50}
              />
            </span>
          </p>
          <p className="text-gray-600 leading-relaxed max-w-xl mx-auto lg:mx-0">
            I'm passionate about crafting beautiful, user-friendly web
            experiences. I love turning ideas into reality with clean code and
            creative design.
          </p>

          <div className="flex gap-4  ">
            <a href="projects">
              <Button className="md:py-3 md:px-6 rounded-md py-1  px-4 bg-orange-300 hover:bg-orange-600">
                <span className="flex items-center gap-2">
                  View My Work <FaArrowDown className="animate-bounce" />
                </span>
              </Button>
            </a>
            <Button className="md:py-3 md:px-6 py-2 px-4 rounded-md bg-orange-300 hover:bg-orange-600 ">
              Contact Me
            </Button>
          </div>
        </div>
        <div>
          <img
            src={heroimage}
            alt=""
            className=" rounded-3xl object-cover w-[70%] mx-auto"
          />
        </div>
      </div>
    </>
  );
};

export default HeroSection;
