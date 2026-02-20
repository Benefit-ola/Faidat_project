import React from "react";
import { heroimage } from "../../Components/Constant";
import { FaRegHeart } from "react-icons/fa";
import AboutCard from "./AboutCard";
import { RiCodeSSlashFill } from "react-icons/ri";
import { LuLightbulb } from "react-icons/lu";

const About = () => {
  const About = [
    {
      icon: <RiCodeSSlashFill />,
      title: "Clean Code",
      description:
        "I write clean, maintainable code that is easy to understand and modify.",
    },
    {
      icon: <FaRegHeart />,
      title: "passion ",
      description: "I genuinely love what I do and it shows in my work",
    },
    {
      icon: <LuLightbulb />,
      title: "Always Learning",
      description: "I'm constantly growing and exploring new technologies.",
    },
  ];
  return (
    <>
      <div>
        <h1 className=" font-bold text-center text-5xl md:mt-6 mt-4 ">About <span className="text-orange-500"> Me</span></h1>
        <p className="text-gray-600 text-center mt-5">Get to know me better

</p>
        <div className="flex flex-col md:flex-row gap-10 md:mt-6  w-full mx-auto px-6 py-10 items-center justify-center">
          <div className="hidden md:block">
            <img
              src={heroimage}
              alt=""
              className=" rounded-2xl object-cover w-[75%] mx-auto"
            />
          </div>
          <div className="">
            <p className="  text-gray-600  mx-auto text-lg">
              Hello! I'm{" "}
              <span className="font-bold text-orange-400 text-xl animate-pulse">
                Olawuyi Faidat
              </span>
              , a passionate frontend developer based in Nigeria. I love
              creating beautiful and functional websites that provide great user
              experiences.
            </p>
            <p className=" text-gray-600 max-w-4xl mx-auto text-lg mt-5">
              My journey into web development started with curiosity about how
              websites work. Now, I'm dedicated to building responsive,
              accessible, and visually appealing web applications. foundation in
              HTML, CSS, and JavaScript, I specialize in crafting responsive and
              interactive websites that captivate users. I thrive on turning
              ideas into reality through clean code and creative design. When
              I'm not coding, you can find me exploring the latest trends in web
              development or working on personal projects to further enhance my
              skills.
            </p>
            {/* <div className="flex flex-col md:flex-row gap-4 mt-5">
  {About.map((item, index) => (
    <AboutCard
      key={index}
      icon={item.icon}
      title={item.title}
      description={item.description}
    />
  ))}
</div> */}
            <div className="flex flex-col sm:flex-row sm:flex-wrap gap-4 mt-5">
              {About.map((item, index) => (
                <AboutCard
                  key={index}
                  icon={item.icon}
                  title={item.title}
                  description={item.description}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default About;
