import React from "react";
import { img1, img2 } from "../../Components/Constant";

const projects = [
  {
    id: 1,
    title: "Food Recipe App",
    desc: "A web application that allows users to search for and view various food recipes.",
    image: img1,
    live: "https://recipes-portfolio-2026.surge.sh",
    github: "https://github.com/Benefit-ola/Recipes",
  },
  {
    id: 2,
    title: "Calculator App",
    desc: "A simple calculator application built with JavaScript and styled with CSS.",
    image: img2,
    live: "https://calculator-7by6i9alf-faidats-projects.vercel.app/",
    github: "#",
  },
];

const Projects = () => {
  return (
    <section className="py-16 px-6">
      <div>
        <h1 className="text-5xl font-bold text-center">
          My <span className="text-orange-500">Projects</span>
        </h1>
      </div>

      {/* cards */}
      <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {projects.map((item) => (
          <div
            key={item.id}
            className="rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition"
          >
            <img
              src={item.image}
              alt={item.title}
              className="w-full h-48 object-cover"
            />

            <div className="p-5">
              <h3 className="text-xl font-semibold">
                {item.title}
              </h3>

              <p className="text-gray-600 text-sm mt-2">
                {item.desc}
              </p>

              <div className="flex gap-4 mt-4">
                <a
                  href={item.live}
                  target="_blank"
                  rel="noreferrer"
                  className="text-orange-500 font-medium hover:underline"
                >
                  Live
                </a>

                <a
                  href={item.github}
                  target="_blank"
                  rel="noreferrer"
                  className="font-medium hover:underline"
                >
                  GitHub
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Projects;
