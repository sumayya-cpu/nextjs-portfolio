import React from "react";
import { motion } from "framer-motion";

const Header = () => {
  const name = "ipsum";
  const marque = "sed quia non numquam";

  return (
    <div className="w-11/12 max-w-screen-xl text-center mx-auto min-h-screen flex flex-col items-center justify-center gap-6 px-4 sm:px-6 sm:min-h-[200px]lg:px-8">
      
      {/* Name and Message Section */}
      <div className="flex flex-col md:flex-row items-center justify-between py-16 md:py-24 gap-6 md:gap-x-16 text-center md:text-left w-full">
        
        {/* Name Section */}
        <div className="flex space-x-1 text-6xl sm:text-7xl md:text-[10vw] font-semibold font-Poppins leading-tight">
          {name.split("").map((letter, index) => (
            <motion.span
              key={index}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: index * 0.2 }}
              className="inline-block"
            >
              {letter}
            </motion.span>
          ))}
        </div>

        {/* Message Section */}
        <div className="text-base sm:text-lg md:text-xl lg:text-2xl text-gray-300 max-w-md">
          <p>
            Ut enim ad minima veniam, quis nostrum exercitationem ullam corporis suscipit.
          </p>
        </div>
      </div>

      {/* Marquee Animated Subtitle */}
      <div className="w-full overflow-hidden">
        <div className="flex space-x-4 animate-marquee whitespace-nowrap">
          {marque.split("").map((letter, index) => (
            <motion.span
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="inline-block text-4xl sm:text-5xl md:text-7xl lg:text-8xl mx-2 sm:mx-4 py-2"
              style={{
                WebkitTextStroke: "1px white",
                color: "transparent",
              }}
            >
              {letter}
            </motion.span>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Header;
