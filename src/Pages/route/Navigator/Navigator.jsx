import React from "react";

// import About from "../../About/About";
import Home from "../../Home/Home";
import Projects from "../../Projects/Project";
import Contact from "../../Contact/Contact";
import Skills from "../../Skills/Skills";
import {  contact, home, projects, services, skills } from "../Paths";
import Service from "../../myService/Service";





// import { about, contact, home, projects, skills } from "../Path";
// import { About, about, Contact, contact, home, Home, Project, Projects, projects, Skills, skills } from "../../../Components/Constant";

export const Navigator = [
  {
    path: home,
    element: <Home />,
  },
  {
    path: skills,
    element: <Skills />,
  },
  // {
  //   path: about,
  //   element: <About />,
  // },
  {
    path: projects,
    element: <Projects />,
  },
  {
    path: contact,
    element: <Contact />,
  },
    {
    path: services,
    element: <Service />,
  },
];

