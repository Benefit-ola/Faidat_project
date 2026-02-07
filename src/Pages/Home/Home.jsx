// import React from 'react'
// import HeroSection from '../../Components/HeroSection/HeroSection'
import About from '../About/About'
//  import { About } from '../../Components/Constant'
 import HeroSection from '../../Components/HeroSection/HeroSection'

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
    <div className="scroll-smooth">

      <section id="home" className="scroll-mt-24">
        <HeroSection />
      </section>

      <section id="about" className="scroll-mt-24">
        <About />
      </section>

    </div>
  )
}

export default Home
