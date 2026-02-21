import React from "react";
import HeroSection from "../../Components/HeroSection/HeroSection";
import About from "../About/About";
import Skills from "../Skills/Skills";
import Service from "../myService/Service";
import Projects from "../Projects/Project";
import Contact from "../Contact/Contact";

const Home = () => {
  return (
    <div className="scroll-smooth">
      {/* Hero Section */}
      <section id="home" className="min-h-screen scroll-mt-24">
        <HeroSection />
      </section>

      {/* About Section */}
      <section id="about" className="min-h-screen scroll-mt-24">
        <About />
      </section>

      {/* Skills Section */}
      <section id="skills" className="min-h-screen scroll-mt-24">
        <Skills />
      </section>

      {/* Services Section */}
      <section id="services" className="min-h-screen scroll-mt-24">
        <Service />
      </section>

      {/* Projects Section */}
      <section id="projects" className="min-h-screen scroll-mt-24">
        <Projects />
      </section>

      {/* Contact Section */}
      <section id="contact" className="min-h-screen scroll-mt-24">
        <Contact />
      </section>
    </div>
  );
};

export default Home;