import React from "react";

import Button from "../../../share/Button";
import { FaArrowDown } from "react-icons/fa";
import { Typewriter } from "react-simple-typewriter";
import { heroimage } from "../Constant";

const HeroSection = () => {
  return (
    <>
      <div
        className=" flex justify-between w-full max-w-7xl mx-auto px-6 py-20
      "
      >
        <div className="p-10 w-fullw-full lg:w-1/2 space-y-4 text-center lg:text-left">
          <h1 className="font-bold text-5xl leading-tight w-[35.5rem] animate-fade-up ">
            Hi, I'm <span className="text-orange-300">Olawuyi Faidat</span>
            <span className="inline-block origin-bottom-right animate-wave">
              👋
            </span>
          </h1>

          <p className="font-semibold text-2xl text-gray-700  animate-pulse">
            <span>
              <Typewriter
                words={[
                  "Frontend Developer",
                  "UI/UX Designer",
                  "Web Developer",
                ]}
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

          <div className="flex gap-4 ">
            <Button className="py-3 px-6 bg-orange-500 hover:bg-orange-600">
              <span className="flex items-center gap-2">
                View My Work <FaArrowDown className="animate-bounce" />{" "}
              </span>
            </Button>

            <Button className="py-3 px-6  bg-orange-500 hover:bg-orange-600 ">
              Contact Me
            </Button>
          </div>
        </div>
        <div>
          <img src={heroimage} alt="" className=" rounded-full object-cover w-[65%] mx-auto" />
        </div>
      </div>
    </>
  );
};

export default HeroSection;

// import React from "react";
// import { heroImage } from "../../constants";
// import Button from "../../../share/Button";
// import { FaArrowDown } from "react-icons/fa";

// const HeroSection = () => {
//   return (
//     <section className="w-full bg-gradient-to-br from-slate-50 via-white to-slate-100">
//       <div className="max-w-7xl mx-auto px-6 py-20 flex flex-col-reverse lg:flex-row items-center gap-14">

//         {/* Text side */}
//         <div className="w-full lg:w-1/2 space-y-6 text-center lg:text-left">
//           <h1 className="font-bold text-4xl sm:text-5xl leading-tight">
//             Hi, I'm <span className="text-blue-600">Olawuyi Faidat</span> 👋
//           </h1>

//           <p className="font-semibold text-2xl text-gray-700">
//             Frontend Developer
//           </p>

//           <p className="text-gray-600 leading-relaxed max-w-xl mx-auto lg:mx-0">
//             I'm passionate about crafting beautiful, user-friendly web
//             experiences. I love turning ideas into reality with clean code and
//             creative design.
//           </p>

//           <div className="flex flex-col sm:flex-row justify-center lg:justify-start gap-4 pt-4">
//             <Button>
//               <span className="flex items-center gap-2">
//                 View My Work <FaArrowDown className="animate-bounce" />
//               </span>
//             </Button>

//             <Button>
//               Contact Me
//             </Button>
//           </div>
//         </div>

//         {/* Image side */}
//         <div className="w-full lg:w-1/2 flex justify-center">
//           <div className="relative">
//             <div className="absolute -inset-3 bg-blue-500/20 rounded-3xl blur-2xl" />

//             <img
//               src={heroImage}
//               alt="Olawuyi Faidat"
//               className="relative w-[260px] sm:w-[320px] lg:w-[380px] h-auto rounded-3xl object-cover shadow-2xl border border-white"
//             />
//           </div>
//         </div>

//       </div>
//     </section>
//   );
// };

// export default HeroSection;
