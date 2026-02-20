import React from "react";
import { FaArrowUp, FaGithub, FaTwitter } from "react-icons/fa";
import { FiLinkedin } from "react-icons/fi";
import { ImWhatsapp } from "react-icons/im";
import Button from "../../../share/Button";
import { IoIosHeartEmpty } from "react-icons/io";

const Footer = () => {
  return (
    <>
      <div className="  flex flex-col text-center items-center  p-5 ">
     <div className="flex gap-5 justify-center mt-4">
  <a
    href="https://www.linkedin.com/in/faidat-olawuyi-a149b3337"
    target="_blank"
    rel="noreferrer"
    className="text-3xl text-orange-400 transition hover:scale-110 hover:text-orange-500 active:scale-95"
  >
    <FiLinkedin />
  </a>

  <a
    href="https://github.com/Benefit-ola"
    target="_blank"
    rel="noreferrer"
    className="text-3xl text-orange-400 transition hover:scale-110 hover:text-orange-500 active:scale-95"
  >
    <FaGithub />
  </a>

  <a
    href="https://twitter.com/your-username"
    target="_blank"
    rel="noreferrer"
    className="text-3xl text-orange-400 transition hover:scale-110 hover:text-orange-500 active:scale-95"
  >
    <FaTwitter />
  </a>

  <a
    href="https://wa.me/+2347057235312"
    target="_blank"
    rel="noreferrer"
    className="text-3xl text-orange-400 transition hover:scale-110 hover:text-orange-500 active:scale-95"
  >
    <ImWhatsapp />
  </a>
</div>

        <div className="flex justify-center">
          <h2 className="mt-4 text-gray-500 flex items-center gap-1">
            Made with
            <IoIosHeartEmpty className="text-orange-500 animate-pulse text-3xl " />
            by Faidat
          </h2>
        </div>

        <div className="text-center mt-2 text-gray-500 ">
          ©{new Date().getFullYear()}
        </div>
        <button
          className="mt-4 bg-orange-500 hover:bg-orange-600 text-white px-3 py-2 rounded-full
             flex items-center justify-center gap-2"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        >
          <FaArrowUp className="animate-bounce" />
        </button>
      </div>
    </>
  );
};

export default Footer;
