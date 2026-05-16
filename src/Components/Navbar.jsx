import React, { useState } from "react";
import hamburger from "../assets/icon-hamburger.svg";
import logo from "../assets/logo.svg";
import intro from "../assets/illustration-intro.svg";
import iconClose from "../assets/icon-close.svg";

const Navbar = () => {
  const [openManu, setOpenMenu] = useState(false);
  const handleOpenMenu = () => {
    setOpenMenu(!openManu);
  };
  return (
    <div className="pt-12">
      <nav className="max-w-6xl mx-auto px-6 flex justify-between items-center">
        <img src={logo} alt="logo" />
        <div className="hidden md:block">
          <ul className="flex justify-center gap-6 lg:gap-8 xl:gap-10">
            <li>
              <a
                href="#"
                className="text-blue-950 font-semibold hover:text-orange-400"
              >
                Pricing
              </a>
            </li>
            <li>
              <a
                href="#"
                className="text-blue-950 font-semibold hover:text-orange-400"
              >
                Product
              </a>
            </li>
            <li>
              <a
                href="#"
                className="text-blue-950 font-semibold hover:text-orange-400"
              >
                About Us
              </a>
            </li>
            <li>
              <a
                href="#"
                className="text-blue-950 font-semibold hover:text-orange-400"
              >
                Careers
              </a>
            </li>
            <li>
              <a
                href="#"
                className="text-blue-950 font-semibold hover:text-orange-400"
              >
                Community
              </a>
            </li>
          </ul>
        </div>
        {openManu && (
          <div className="fixed inset-0 bg-linear-to-t from-black/60 z-10 md:hidden"></div>
        )}
        {openManu ? (
          <div
            className="bg-white top-28 left-1/2 -translate-x-1/2 fixed
              w-3/4 p-12 z-20
              flex flex-col justify-center text-center items-center
              font-bold gap-8 md:hidden rounded-md"
          >
            <a className="hover:opacity-50" href="#">
              Pricing
            </a>
            <a className="hover:opacity-50" href="#">
              Product
            </a>
            <a className="hover:opacity-50" href="#">
              About Us
            </a>
            <a className="hover:opacity-50" href="#">
              Careers
            </a>
            <a className="hover:opacity-50" href="#">
              Community
            </a>
          </div>
        ) : (
          ""
        )}

        <div>
          <button
            className="hidden md:block w-40 py-3.5
         bg-orange-400 text-white text-sm font-semibold
          rounded-full shadow-lg shadow-orange-400/50
           hover:opacity-80 transition-all duration-200
            cursor-pointer"
          >
            Get Started
          </button>

          {!openManu ? (
            <img
              onClick={handleOpenMenu}
              className="cursor-pointer  md:hidden fixed z-30 right-15 top-12"
              src={hamburger}
              alt="Menu"
            />
          ) : (
            <img
              onClick={handleOpenMenu}
              className="cursor-pointer md:hidden fixed z-30  right-15 top-12"
              src={iconClose}
              alt="Menu"
            />
          )}
        </div>
      </nav>
    </div>
  );
};

export default Navbar;
