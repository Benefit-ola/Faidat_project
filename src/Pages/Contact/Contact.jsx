import React from "react";
import { IoLocationOutline } from "react-icons/io5";
import { MdLocalPhone, MdOutlineMail } from "react-icons/md";

const ContactSection = () => {
  return (
    <section id="contact" className="w-full px-4 sm:px-6 md:px-10 py-14">
      <div>
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-center">
          Let's <span className="text-orange-500">Connect</span>
        </h1>
        <p className="text-center text-gray-500 text-sm sm:text-base md:text-lg mt-2 md:mb-8">
          Have a project in mind? I'd love to hear from you!
        </p>
      </div>

      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center gap-10 mt-10">
        
        <div className="w-full md:w-1/2 px-2 sm:px-0 space-y-6">
          <h2 className="text-xl sm:text-2xl md:text-4xl font-bold leading-tight text-center md:text-left">
            Let’s work together 🚀
          </h2>

          <p className="text-gray-600 max-w-md mx-auto md:mx-0 text-sm sm:text-base text-center md:text-left">
            I’m always excited to take on new challenges and collaborate on
            interesting projects. Whether you have a question, a project idea or
            just want to say hi, feel free to reach out.
          </p>

          <div className="mt-6 flex justify-center md:justify-start">
            <form className="w-full max-w-md space-y-5">
              {/* Email */}
              <div className="relative group">
                <MdOutlineMail className="text-xl text-orange-400 absolute top-1/2 left-4 -translate-y-1/2" />
                <p className="w-full border text-sm border-gray-300 rounded-lg px-4 py-3 pl-11 break-all">
                  olawuyiodunolafaidat408@gmail.com
                </p>
              </div>

              {/* Location */}
              <div className="relative group">
                <IoLocationOutline className="text-xl text-orange-400 absolute top-1/2 left-4 -translate-y-1/2" />
                <p className="w-full border text-sm border-gray-300 rounded-lg px-4 py-3 pl-11">
                  Lagos, Nigeria
                </p>
              </div>

              {/* Phone */}
              <div className="relative group">
                <MdLocalPhone className="text-xl text-orange-400 absolute top-1/2 left-4 -translate-y-1/2" />
                <p className="w-full border text-sm border-gray-300 rounded-lg px-4 py-3 pl-11">
                  +234 814 336 8795
                </p>
              </div>
            </form>
          </div>

          <div className="flex flex-wrap justify-center md:justify-start gap-4 pt-4">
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

        
        <div className="w-full md:w-1/2 flex justify-center">
          <div className="w-full max-w-md bg-white border border-gray-200 p-6 sm:p-8 rounded-2xl shadow-sm hover:shadow-md transition-shadow duration-300">
            <h3 className="text-lg sm:text-xl font-semibold mb-6 text-center md:text-left">
              Send me a message
            </h3>

            <form className="space-y-5">
              <div className="group">
                <label
                  htmlFor="name"
                  className="block text-sm font-medium text-gray-600 mb-1"
                >
                  Name
                </label>
                <input
                  id="name"
                  type="text"
                  placeholder="Your name"
                  className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none
                             focus:border-orange-400 focus:ring-2 focus:ring-orange-200"
                />
              </div>

              <div className="group">
                <label
                  htmlFor="email"
                  className="block text-sm font-medium text-gray-600 mb-1"
                >
                  Email
                </label>
                <input
                  id="email"
                  type="email"
                  placeholder="you@example.com"
                  className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none
                             focus:border-orange-400 focus:ring-2 focus:ring-orange-200"
                />
              </div>

              <div className="group">
                <label
                  htmlFor="message"
                  className="block text-sm font-medium text-gray-600 mb-1"
                >
                  Message
                </label>
                <textarea
                  id="message"
                  rows="4"
                  placeholder="Tell me about your project or just say hi 👋"
                  className="w-full resize-none rounded-lg border border-gray-300 px-4 py-3 outline-none
                             focus:border-orange-400 focus:ring-2 focus:ring-orange-200"
                ></textarea>
              </div>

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