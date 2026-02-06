import { BrowserRouter, Route, Routes } from "react-router-dom";
import Navbar from "./Components/Nav/nav";
import Footer from "./pages/Footer/Footer";
import React from "react";
import { Navigator } from "./Route/Navigator";

const Index = () => {
  return (
    <div className=" bg-orange-100 " >
      {/* <Navbar />
      <main>
        <HeroSection />
        <AboutSection />
        <SkillsSection />
        <ProjectsSection />
        <ContactSection />
      </main>
      <Footer /> */}
      <BrowserRouter>
      <Navbar/>
        <Routes>
          
          {Navigator.map((items, index) => (
            <Route key={index} path={items.path} element={items.element} />
          ))}
        </Routes>
        <Footer/>
      </BrowserRouter>
    </div>
  );
};

export default Index;
