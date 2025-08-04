import React, { useState } from "react";
import { motion } from "framer-motion";
import { useCursor } from "../context/CursorContext";

const About = () => {
  const { setCursorVariant } = useCursor();


  return (
    <motion.div
      id="about"
      className="w-full px-[2%] py-10 scroll-mt-20"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 1 }}
    >
   

      <motion.h4
        initial={{ opacity: 0, y: -20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.3 }}
        className="text-[15vw] font-Poppins mix-blend-exclusion 
        relative z-10 text-right text-white mb-6 mx-10 font-semibold"
      >
        Mehrin
      </motion.h4>

      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
        className="flex w-full lg:flex-row -my-20 items-center"
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, y: 1 }}
          transition={{ duration: 0.6 }}
          className="flex flex-col justify-center items-center"
          onMouseEnter={() => setCursorVariant("video")}
          onMouseLeave={() => setCursorVariant("default")}
        >
          <video className="w-full max-w-full" autoPlay loop muted>
            <source src="/reel1.mp4" type="video/mp4" />
            Your browser does not support the video tag.
          </video>
        </motion.div>
      </motion.div>
    </motion.div>
  );
};

export default About;
