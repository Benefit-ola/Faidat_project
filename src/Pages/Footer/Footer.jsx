import React from "react";
import { FaArrowUp, FaGithub, FaTwitter } from "react-icons/fa";
import { FiLinkedin } from "react-icons/fi";
import { ImWhatsapp } from "react-icons/im";
import Button from "../../../share/Button";

const Footer = () => {
  return (
    <>
      <div className="  flex flex-col text-center items-center  p-5 ">
        <div className="flex gap-5 text-center mt-4 ">
          <FiLinkedin className="text-3xl " />
          <FaGithub  className="text-3xl" />
          <FaTwitter   className="text-3xl"/>
          <ImWhatsapp   className="text-3xl"/>
        </div>
        <h2 className="text-center mt-4  ">Made with ❤️ by Faidat</h2>
     
      <div className="text-center mt-2 ">©{new Date().getFullYear()}</div>
 <button
  className="mt-4 bg-orange-500 hover:bg-orange-600 text-white px-3 py-2 rounded-full
             flex items-center justify-center gap-2"
  onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
>
  <FaArrowUp  className="animate-bounce"/>
</button>

       </div>
    </>
  );
};

export default Footer;
