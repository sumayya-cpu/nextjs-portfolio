import Image from 'next/image';
import { assets } from './assets/assets';
import React, { useEffect, useState } from "react";

const Navbar = ({ isDarkMode, setIsDarkMode }) => {
  const [isScroll, setIsScroll] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScroll(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll); // ✅ cleanup
  }, []);

  return (
    <>
      {/* Background image */}
      {/* <div className="fixed top-0 right-0 w-full lg:w-11/12 -z-10 translate-y-[-80%] dark:hidden">
        <Image src={assets.header_bg_color} alt="Header Background" className="w-full" />
      </div> */}

      {/* Navbar */}
      <nav
        className={`w-full fixed px-4 sm:px-6 lg:px-8 xl:px-[8%] py-4 flex items-center justify-between z-50 transition-all ${
          isScroll
            ? "bg-white bg-opacity-50 backdrop-blur-lg shadow-sm dark:bg-darkTheme dark:shadow-white/20"
            : ""
        }`}
      >
        {/* Logo */}
      <a href="#top">
  <Image
    src={isDarkMode ? "/assets/logo_new.png" : "/assets/logo_whitee.png"}
    className="w-24 sm:w-28 cursor-pointer mr-4 sm:mr-14"
    alt="Logo"
    width={112} // w-28 = 112px
    height={40} // You can provide height or use `layout="intrinsic"`
  />
</a>

        {/* Desktop Menu */}
        <ul
          className={`hidden md:flex items-center gap-4 sm:gap-6 lg:gap-8 rounded-full px-6 sm:px-12 py-3 ${
            isScroll
              ? ""
              : "bg-white shadow-sm bg-opacity-50 dark:border dark:border-white/50 dark:bg-transparent"
          }`}
        >
          <li><a className="font-Ovo" href="#top">Home</a></li>
          <li><a href="#about" className="font-Ovo">About</a></li>
          <li><a href="#services" className="font-Ovo">Services</a></li>
          <li><a href="#work" className="font-Ovo">My Work</a></li>
          <li><a href="#contact" className="font-Ovo">Contact me</a></li>
        </ul>

        {/* Right Actions */}
        <div className="flex items-center gap-4">
          {/* Dark Mode Toggle */}
          <button onClick={() => setIsDarkMode(prev => !prev)}>
            <Image src={isDarkMode ? assets.sun_icon : assets.moon_icon} alt="Dark Mode" className="w-6" />
          </button>

          {/* Contact Button (Desktop) */}
          <a
            href="#contact"
            className="hidden lg:flex items-center gap-3 px-6 sm:px-10 py-2.5 border border-gray-500 rounded-full ml-4 font-Ovo dark:border-white/50"
          >
            Contact
            <Image
              src={isDarkMode ? assets.arrow_icon_dark : assets.arrow_icon}
              className="w-3"
              alt="Arrow"
            />
          </a>

          {/* Mobile Menu Button */}
          <button className="block md:hidden ml-3" onClick={() => setIsMenuOpen(true)}>
            <Image
              src={isDarkMode ? assets.menu_white : assets.menu_black}
              alt="Menu"
              className="w-6"
            />
          </button>
        </div>

        {/* Mobile Menu */}
        <div
          className={`fixed top-0 right-0 w-64 h-screen bg-rose-50 dark:bg-darkHover dark:text-white flex flex-col gap-6 py-20 px-8 transform transition-transform duration-500 z-50 ${
            isMenuOpen ? "translate-x-0" : "translate-x-full"
          }`}
        >
          <button
            className="absolute right-6 top-6"
            onClick={() => setIsMenuOpen(false)}
          >
            <Image
              src={isDarkMode ? assets.close_white : assets.close_black}
              alt="Close"
              className="w-5 cursor-pointer"
            />
          </button>

          <a href="#top" className="font-Ovo" onClick={() => setIsMenuOpen(false)}>Home</a>
          <a href="#about" className="font-Ovo" onClick={() => setIsMenuOpen(false)}>About</a>
          <a href="#services" className="font-Ovo" onClick={() => setIsMenuOpen(false)}>Services</a>
          <a href="#work" className="font-Ovo" onClick={() => setIsMenuOpen(false)}>My Work</a>
          <a href="#contact" className="font-Ovo" onClick={() => setIsMenuOpen(false)}>Contact me</a>
        </div>
      </nav>
    </>
  );
};

export default Navbar;
