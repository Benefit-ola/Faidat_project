import React from "react";
import { heroimage } from "../../Components/Constant";
import { FaRegHeart } from "react-icons/fa";
import AboutCard from "./AboutCard";
import { RiCodeSSlashFill } from "react-icons/ri";
import { LuLightbulb } from "react-icons/lu";

const About = () => {
  const aboutItems = [
    {
      icon: <RiCodeSSlashFill />,
      title: "Clean Code",
      description:
        "I write clean, maintainable code that is easy to understand and modify.",
    },
    {
      icon: <FaRegHeart />,
      title: "Passion",
      description: "I genuinely love what I do and it shows in my work",
    },
    {
      icon: <LuLightbulb />,
      title: "Always Learning",
      description: "I'm constantly growing and exploring new technologies.",
    },
  ];

  return (
    <section id="about" className="w-full">
      <h1 className="font-bold text-center text-3xl sm:text-4xl md:text-5xl mt-10">
        About <span className="text-orange-500">Me</span>
      </h1>

      <p className="text-gray-600 text-center mt-3">
        Get to know me better
      </p>

      <div className="flex flex-col lg:flex-row gap-10 mt-10 w-full max-w-6xl mx-auto px-4 py-10 items-center">
        
        {/* Image */}
        <div className="w-full lg:w-1/2 flex justify-center">
          <img
            src={heroimage}
            alt="About me"
            className="rounded-2xl object-cover w-4/5 max-w-xs sm:max-w-sm md:max-w-md"
          />
        </div>

        {/* Text */}
        <div className="w-full lg:w-1/2 text-center lg:text-left">
          <p className="text-gray-600 text-base sm:text-lg max-w-xl mx-auto lg:mx-0">
            Hello! I'm{" "}
            <span className="font-bold text-orange-400 text-lg sm:text-xl animate-pulse">
              Olawuyi Faidat
            </span>
            , a passionate frontend developer based in Nigeria. I love creating
            beautiful and functional websites that provide great user
            experiences.
          </p>

          <p className="text-gray-600 text-base sm:text-lg max-w-xl mx-auto lg:mx-0 mt-5">
            My journey into web development started with curiosity about how
            websites work. Now, I'm dedicated to building responsive, accessible,
            and visually appealing web applications. With a foundation in HTML,
            CSS, and JavaScript, I specialize in crafting responsive and
            interactive websites that captivate users. I thrive on turning ideas
            into reality through clean code and creative design. When I'm not
            coding, you can find me exploring the latest trends in web
            development or working on personal projects to further enhance my
            skills.
          </p>

          {/* Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-6">
            {aboutItems.map((item, index) => (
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
    </section>
  );
};

export default About;