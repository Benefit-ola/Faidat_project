// import React from "react";
// import { FaLaptopCode, FaMobileAlt, FaPaintBrush } from "react-icons/fa";
// import { FaCartShopping } from "react-icons/fa6";
// import { IoSearch } from "react-icons/io5";

// const Service = () => {
//   const services = [
//     {
//       icon: <FaLaptopCode />,

//       title: "Web Development",
//       description:
//         "I build fast, responsive and dynamic websites using modern technologies like React, Tailwind CSS, ",
//     },
//     {
//       icon: <FaPaintBrush />,

//       title: "UI/UX Design",
//       description:
//         "I design clean, intuitive and engaging user interfaces with a focus on usability.",
//     },
//     {
//       icon: <FaMobileAlt />,

//       title: "Mobile Friendly Development",
//       description:
//         "Ensuring your website is fully responsive,and look amazing on all devices providing a seamless user experience.",
//     },
//     {
//       icon: <FaCartShopping />,
//       title: "E-Commerce Development",
//       description:
//         "I build secure and scalable eCommerce platforms tailored to your business needs.",
//     },
//     {
//       icon: <IoSearch />,

//       title: "SEO Optimization",
//       description:
//         "I optimize websites for better search engine visibility and performance.",
//     },
//   ];
//   return (
//     <div className="text-center py-4 px-2">
//       <h2 className="text-center text-5xl font-bold mb-6 mt-6 ">
//         My <span className="text-red-500">Services</span>
//       </h2>
//       <div className=" flex gap-6 justify-center mx-auto max-w-6xl ">
//         {services.map((service, index) => (
//           <div
//             key={index}
//             className="  w-full p-6 rounded-lg shadow-md hover:shadow-lg transition-transform duration-300 transform hover:-translate-y-1 cursor-pointer bg-white border border-gray-200"
//           >
//             <div className="">
//               <h3 className="text-orange-500 text-3xl mb-4 text-center">{service.icon}</h3>
//              <h3 className="font-bold text-lg">{service.title}</h3>
//               <p className="text-gray-600  mt-2 text-base">{service.description}</p>
//             </div> 
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// };

// export default Service;

import React from "react";
import { FaLaptopCode, FaMobileAlt, FaPaintBrush } from "react-icons/fa";
import { FaCartShopping } from "react-icons/fa6";
import { IoSearch } from "react-icons/io5";

const Service = () => {
  const services = [
    {
      icon: <FaLaptopCode />,
      title: "Web Development",
      description:
        "I build fast, responsive and dynamic websites using modern technologies like React and Tailwind CSS.",
    },
    // {
    //   icon: <FaPaintBrush />,
    //   title: "UI/UX Design",
    //   description:
    //     "I design clean, intuitive and engaging user interfaces with a strong focus on usability.",
    // },
    {
      icon: <FaMobileAlt />,
      title: "Mobile Friendly Development",
      description:
        "Ensuring your website looks great and works perfectly on all devices.",
    },
    {
      icon: <FaCartShopping />,
      title: "E-Commerce Development",
      description:
        "I build secure and scalable e-commerce platforms tailored to your business needs.",
    },
    {
      icon: <IoSearch />,
      title: "SEO Optimization",
      description:
        "I optimize websites for better search engine visibility and performance.",
    },
  ];

  return (
    <section className="py-12 px-6">
      <div className="mb-12"> <h2 className="text-center text-4xl md:text-5xl font-bold ">
        My <span className="text-orange-500">Services</span>
      </h2>
      <p className="mt-5 text-gray-600 md:text-lg text-center text-sm ">
        I offer a range of services to help bring your ideas to life 
      </p>
      </div>
     

      <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-6">
        {services.map((service, index) => (
          <div
            key={index}
            className="group bg-white border border-gray-200 rounded-2xl p-6
                       shadow-sm hover:shadow-lg transition-all duration-300
                       hover:-translate-y-1 cursor-pointer"
          >
            
            <div className="flex items-center justify-center w-14 h-14 rounded-xl
                            bg-orange-50 text-orange-500 text-2xl mb-4 mx-auto
                            group-hover:bg-orange-500 group-hover:text-white
                            transition-all duration-300">
              {service.icon}
            </div>

            <h3 className="font-semibold text-lg mb-2 text-center">
              {service.title}
            </h3>

            <p className="text-gray-600 text-sm text-center leading-relaxed">
              {service.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Service;
