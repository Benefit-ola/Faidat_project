import React from "react";
import { css, git, html, js, react, tailwind } from "../../Components/Constant";

const Skills = () => {
  const skillsData = [
    {
      icon: html,
      title: "HTML",
    },
    {
      icon: css,
      title: "CSS",
    },
    {
      icon: js,
      title: "JavaScript",
    },
    {
      icon: react,
      title: "React",
    },
    {
      icon: tailwind,
      title: "Tailwind CSS",
    },
    {
      icon: git,
      title: "Git",
    },
  ];
  return (
    <>
      <div className="p-3">
        <div className="flex flex-col items-center">
          
          <h2 className="text-5xl font-bold mb-4">My <span className="text-orange-500">Skills</span></h2>
          <p className="mb-6 text-orange-300 text-lg">
            Technologies I work with to bring ideas to life
          </p>
        </div>

        <div className=" flex  gap-6 mx-auto flex-wrap justify-center">
          {skillsData.map((skill, index) => (
            <div
              key={index}
              className="bg-white p-12 rounded-lg shadow-md hover:shadow-lg  duration-300 cursor-pointer transition-transform transform hover:-translate-y-2"
            >
              <div className=" w-14 h-14 mb-4 bg-orange-50 ">
                <img src={skill.icon} alt={skill.title}  className="w-full h-full object-contain "/>
              </div>
              <h3 className="text-xl font-bold">{skill.title}</h3>
            </div>
          ))}
        </div>
      </div>
    </>
  );
};

export default Skills;
