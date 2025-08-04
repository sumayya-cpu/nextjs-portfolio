"use client";
import React from "react";
import { motion } from "framer-motion";
import { useCursor } from "../context/CursorContext";
import { Parallax } from "react-scroll-parallax";
import Image from "next/image";
import { assets } from "./assets/assets";
import TiltImage from "./Tiltimage";

const teamImages = [
  { src: assets.photo_1, alt: "Team Member 1", speed: -20 },
  { src: assets.photo_2, alt: "Team Member 2", speed: -20 },
  { src: assets.photo_3, alt: "Team Member 3", speed: -10 },
  { src: assets.photo_4, alt: "Team Member 4", speed: -20 },
  { src: assets.photo_2, alt: "Team Member 5", speed: -10 },
];

const Team = () => {
  const { setCursorVariant, setCursorText } = useCursor();

  const handleMouseEnter = () => {
    setCursorVariant("text");
    setCursorText("sass");
  };

  const handleMouseLeave = () => {
    setCursorVariant("default");
    setCursorText("");
  };

  return (
    <motion.section
      id="team"
      className="w-full px-[4%] py-10 scroll-mt-20 overflow-hidden"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 1 }}
    >
      {/* Top Image */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6 }}
        className="flex flex-col justify-center items-center relative overflow-hidden group"
        onMouseEnter={() => setCursorVariant("video")}
        onMouseLeave={() => setCursorVariant("default")}
      >
        <Parallax speed={-10} className="h-[400px] sm:h-[500px] lg:h-[700px] w-full overflow-hidden">
          <TiltImage
            src={assets.snow}
            alt="Snow Background"
            priority
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-95 group-hover:-translate-y-2"
          />
        </Parallax>
      </motion.div>

      {/* Heading */}
      <h1 className="text-5xl sm:text-6xl md:text-8xl lg:text-9xl text-center mt-10 font-bold font-Poppins">
        unde <span className="font-light">omnis</span> iste
      </h1>

      {/* Team Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6 sm:gap-8 lg:gap-12 mt-16 sm:mt-20 lg:mt-28">
        {teamImages.map((img, index) => (
          <div
            key={index}
            className={`overflow-hidden group ${
              index % 2 !== 0 ? "mt-10 md:mt-14 lg:mt-20" : ""
            }`}
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
          >
            <Parallax
              speed={img.speed}
              className="h-[250px] sm:h-[300px] md:h-[350px] lg:h-[400px] w-auto overflow-hidden"
            >
              <Image
                src={img.src}
                alt={img.alt}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-95 group-hover:-translate-y-2"
              />
            </Parallax>
          </div>
        ))}
      </div>
    </motion.section>
  );
};

export default Team;
