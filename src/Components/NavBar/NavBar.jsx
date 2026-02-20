import React, { useState } from "react";
import { GiHamburgerMenu } from "react-icons/gi";
import { IoClose } from "react-icons/io5";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 w-full z-50 bg-gradient-to-r from-orange-100 via-orange-200 to-orange-300 shadow-md">
      <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
        {/* Logo */}
        <h2 className="font-bold text-2xl cursor-pointer">
          Faidat.<span className="text-orange-500">Dev</span>
        </h2>

        {/* Desktop menu */}
        <nav className="hidden md:block">
          <ul className="flex items-center gap-6">
            {["home", "about", "services", "skills", "project", "contact"].map(
              (item) => (
                <li key={item}>
                  <a
                    href={`#${item}`}
                    className="font-bold text-lg transition-all duration-300 hover:text-orange-500 hover:scale-110 inline-block"
                  >
                    {item.charAt(0).toUpperCase() + item.slice(1)}
                  </a>
                </li>
              )
            )}
          </ul>
        </nav>

        {/* Mobile toggle */}
        <button
          className="md:hidden text-2xl"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <IoClose /> : <GiHamburgerMenu />}
        </button>
      </div>

      {/* Mobile menu dropdown */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-300
        ${isOpen ? "max-h-96" : "max-h-0"}`}
      >
        <ul className="flex flex-col items-center gap-6 py-6 bg-orange-100">
          {["home", "about", "services", "skills", "project", "contact"].map(
            (item) => (
              <li key={item}>
                <a
                  href={`#${item}`}
                  onClick={() => setIsOpen(false)}
                  className="font-semibold text-lg hover:text-orange-500"
                >
                  {item.charAt(0).toUpperCase() + item.slice(1)}
                </a>
              </li>
            )
          )}
        </ul>
      </div>
    </header>
  );
};

export default Navbar;