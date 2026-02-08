// import React from "react";
// import { IoLocationOutline } from "react-icons/io5";
// import { MdLocalPhone, MdOutlineMail } from "react-icons/md";

// const Contact = () => {
//   return (
//     <>
//       <div className="">
//         <div>
//           <h1 className="text-5xl font-bold text-center mt-10 text-orange-300">
//             Let's Connect
//           </h1>
//           <p className="text-center text-lg mt-4">
//             Have a project in mind? I'd love to hear from you!
//           </p>
//           <div className="flex flex-col md:flex-row  justify-between items-center mx-auto mt-10 w-full px-6 md:px-10 py-10 gap-6">
//             <div className="w-full md:w-1/2 p-10">
//               <h2 className="text-4xl font-semibold">
//                 Let's Work Together! 🚀
//               </h2>

//               <p className="text-sm max-w-lg mt-5 text-gray-600">
//                 I'm always excited to take on new challenges and collaborate on
//                 interesting projects. Whether you have a question, a project
//                 idea, or just want to say hi, feel free to reach out!
//               </p>
//               <div className="mt-6 ">
//                 <form className="w-full max-w-md space-y-4">
//                   {/* Email */}
//                   <div className="relative">
//                     <MdOutlineMail className="text-4xl absolute top-3 left-3" />

//                     <input
//                       type="email"
//                       placeholder="your.email@example.com"
//                       className="w-full border rounded-md px-3 py-4 outline-none focus:ring-2 focus:ring-orange-300 pl-14"
//                     />
//                   </div>

//                   {/* Location */}
//                   <div className="relative">
//                     <IoLocationOutline className="text-4xl absolute top-3 left-3" />

//                     <input
//                       type="text"
//                       placeholder="lagos, Nigeria"
//                       className="w-full border rounded-lg px-3 py-4 outline-none focus:ring-2 focus:ring-orange-300 pl-14"
//                     />
//                   </div>

//                   {/* Phone */}
//                   <div className="relative gap-3">
//                     <MdLocalPhone className="text-4xl absolute top-3 left-3" />

//                     <input
//                       type="tel"
//                       placeholder="+234 8143368795"
//                       className="w-full border rounded-md px-3 py-5 outline-none focus:ring-2 focus:ring-orange-300 pl-14"
//                     />
//                   </div>
//                 </form>
//               </div>
//             </div>

//              <div className="w-full md:w-auto border p-10 rounded-lg shadow-md">
//               <h2 className="text-2xl font-semibold">Send Me a Message</h2>
//               <form action="">
//                 <label
//                   htmlFor="name"
//                   className="block text-sm font-medium mb-1"
//                 >
//                   Name
//                 </label>
//                 <input
//                   type="text"
//                   placeholder="Your Name"
//                   className="w-full border rounded-md px-3 py-4 outline-none focus:ring-2 focus:ring-orange-300 mt-4"
//                 />
//                 <label htmlFor="email" className=" text-sm font-medium mb-1">
//                   Email
//                 </label>
//                 <input
//                   type="email"
//                   placeholder="Your Email"
//                   className="w-full border rounded-md px-3 py-4 outline-none focus:ring-2 focus:ring-orange-300 mt-4"
//                 />
//                 {/* <label htmlFor="message" className=" text-sm font-medium ">
//                   Message
//                 </label> */}
//                 <textarea
//                   placeholder="tell me about your project or just say hi! 👋 "
//                   className="w-full border rounded-md px-3 py-4 outline-none focus:ring-2 focus:ring-orange-300 mt-4"
//                 ></textarea>

//                 <button
//                   type="submit"
//                   className="w-full bg-orange-400 text-white py-2 rounded-md hover:bg-orange-500 transition"
//                 >
//                   Send
//                 </button>
//               </form>
//             </div>
//             {/* <div className="w-full md:w-auto border p-10 rounded-lg shadow-md">
//   <h2 className="text-2xl font-semibold">Send Me a Message</h2>

//   <form className="mt-4 space-y-4">

//     <div className="w-full">
//       <label htmlFor="name" className="block text-sm font-medium mb-1">
//         Name
//       </label>
//       <input
//         id="name"
//         type="text"
//         placeholder="Your Name"
//         className="w-full border rounded-md px-3 py-4 outline-none focus:ring-2 focus:ring-orange-300"
//       />
//     </div>

//     <div className="w-full">
//       <label htmlFor="email" className="text-sm font-medium mb-1">
//         Email
//       </label>
//       <input
//         id="email"
//         type="email"
//         placeholder="Your Email"
//         className="w-full border rounded-md px-3 py-2 outline-none focus:ring-2 focus:ring-orange-300"
//       />
//     </div>

//     <div className="w-full">
//       <label htmlFor="message" className=" text-sm font-medium mb-1">
//         Your Message
//       </label>
//       <textarea
//         id="message"
//         placeholder="Tell me about your project or just say hi! 👋"
//         className="w-full border rounded-md px-3 py-4 outline-none focus:ring-2 focus:ring-orange-300"
//       ></textarea>
//     </div>

//     <button
//       type="submit"
//       className="w-full bg-orange-400 text-white py-2 rounded-md hover:bg-orange-500 transition"
//     >
//       Send
//     </button>

//   </form>
// </div> */}

//           </div>
//         </div>
//       </div>
//     </>
//   );
// };

// export default Contact;

import React from "react";
import { IoLocationOutline } from "react-icons/io5";
import { MdLocalPhone, MdOutlineMail } from "react-icons/md";

const ContactSection = () => {
  return (
    <section className="w-full px-6 md:px-10 ">
      <div>
        <h1 className="text-5xl font-bold text-center ">
          Let's <span className="text-orange-500">Connect</span>
        </h1>
        <p className="text-center  text-sm md:text-lg  mt-2 md:mb-8  ">
          {" "}
          Have a project in mind? I'd love to hear from you!
        </p>
      </div>

      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center gap-10">
        {/* Left text */}
        <div className="w-full md:w-1/2 p-12 space-y-6">
          <h2 className="text-2xl md:text-4xl font-bold leading-tight">
            Let’s work together 🚀
          </h2>

          <p className="text-gray-600 max-w-md">
            I’m always excited to take on new challenges and collaborate on
            interesting projects. Whether you have a question, a project idea or
            just want to say hi, feel free to reach out.
          </p>

          <div className="mt-6">
            <form className="w-full max-w-md space-y-5">
              {/* Email */}
              <div className="relative group">
                <MdOutlineMail className="text-2xl text-gray-400 absolute top-1/2 left-4 -translate-y-1/2 group-focus-within:text-orange-400 transition" />

                <input
                  type="email"
                  placeholder="your.email@example.com"
                  className="w-full border border-gray-300 rounded-lg px-4 py-3 pl-12
                   outline-none transition
                   focus:border-orange-400 focus:ring-2 focus:ring-orange-200"
                />
              </div>

              {/* Location */}
              <div className="relative group">
                <IoLocationOutline className="text-2xl text-gray-400 absolute top-1/2 left-4 -translate-y-1/2 group-focus-within:text-orange-400 transition" />

                <input
                  type="text"
                  placeholder="Lagos, Nigeria"
                  className="w-full border border-gray-300 rounded-lg px-4 py-3 pl-12
                   outline-none transition
                   focus:border-orange-400 focus:ring-2 focus:ring-orange-200"
                />
              </div>

              {/* Phone */}
              <div className="relative group">
                <MdLocalPhone className="text-2xl text-gray-400 absolute top-1/2 left-4 -translate-y-1/2 group-focus-within:text-orange-400 transition" />

                <input
                  type="tel"
                  placeholder="+234 814 336 8795"
                  className="w-full border border-gray-300 rounded-lg px-4 py-3 pl-12
                   outline-none transition
                   focus:border-orange-400 focus:ring-2 focus:ring-orange-200"
                />
              </div>
            </form>
          </div>

          <div className="flex gap-4 pt-4">
            <div className="flex items-center gap-2 text-sm text-gray-600">
              <span className="w-2 h-2 rounded-full bg-orange-400"></span>
              Quick response
            </div>
            <div className="flex items-center gap-2 text-sm text-gray-600">
              <span className="w-2 h-2 rounded-full bg-orange-400"></span>
              Friendly support
            </div>
          </div>
        </div>

        {/* Right form */}
        <div className="w-full md:w-1/2">
          <div className="bg-white border border-gray-200 p-8 rounded-2xl shadow-sm hover:shadow-md transition-shadow duration-300">
            <h3 className="text-xl font-semibold mb-6">Send me a message</h3>

            <form className="space-y-5">
              {/* Name */}
              <div className="group">
                <label
                  htmlFor="name"
                  className="block text-sm font-medium text-gray-600 mb-1 group-focus-within:text-orange-500 transition"
                >
                  Name
                </label>
                <input
                  id="name"
                  type="text"
                  placeholder="Your name"
                  className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none transition
                             focus:border-orange-400 focus:ring-2 focus:ring-orange-200"
                />
              </div>

              {/* Email */}
              <div className="group">
                <label
                  htmlFor="email"
                  className="block text-sm font-medium text-gray-600 mb-1 group-focus-within:text-orange-500 transition"
                >
                  Email
                </label>
                <input
                  id="email"
                  type="email"
                  placeholder="you@example.com"
                  className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none transition
                             focus:border-orange-400 focus:ring-2 focus:ring-orange-200"
                />
              </div>

              {/* Message */}
              <div className="group">
                <label
                  htmlFor="message"
                  className="block text-sm font-medium text-gray-600 mb-1 group-focus-within:text-orange-500 transition"
                >
                  Message
                </label>
                <textarea
                  id="message"
                  rows="4"
                  placeholder="Tell me about your project or just say hi 👋"
                  className="w-full resize-none rounded-lg border border-gray-300 px-4 py-3 outline-none transition
                             focus:border-orange-400 focus:ring-2 focus:ring-orange-200"
                ></textarea>
              </div>

              {/* Button */}
              <button
                type="submit"
                className="w-full rounded-lg bg-orange-400 py-3 text-white font-medium
                           hover:bg-orange-500 active:scale-[0.98] transition-all"
              >
                Send message
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
