// import React from 'react'
// import HeroSection from '../../Components/HeroSection/HeroSection'
import About from '../About/About'
//  import { About } from '../../Components/Constant'
 import HeroSection from '../../Components/HeroSection/HeroSection'
import Skills from '../Skills/Skills'
import Contact from '../Contact/Contact'
import Service from '../myService/Service'
import Projects from '../Projects/Project'

// const Home = () => {
//   return (
//     <div>
//       <HeroSection/>
//       <About/>
//     </div>
//   )
// }

// export default Home

const Home = () => {
  return (
    <div className="scroll-auto">

      <section id="home" className="scroll-mt-24">
        <HeroSection />
      </section>

      <section id="about" className="scroll-mt-24">
        <About />
      </section>
         <section id="skills" className="scroll-mt-24">
        <Skills />
      </section>
       <section id="services" className="scroll-mt-24">
        <Service/>
      </section>
         <section id="projects" className="scroll-mt-24">
        <Projects/>
      </section>
       <section id="contact" className="scroll-mt-24">
        <Contact/>
      </section>
     
      

    </div>
  )
}

export default Home
