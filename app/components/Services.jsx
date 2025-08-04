"use client";
import React, { useEffect } from "react";
import { motion } from "motion/react";
import { ParallaxBanner, ParallaxBannerLayer } from "react-scroll-parallax";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useCursor } from "../context/CursorContext";


gsap.registerPlugin(ScrollTrigger);

const Services = ({ isDarkMode }) => {
  const { setCursorVariant, setCursorText } = useCursor();

// useEffect(() => {
//   gsap.utils.toArray(".service").forEach((el) => {
//     gsap.fromTo(
//       el,
//       {
//         opacity: 0,
//         y: 50,
//         skewY: 10, // Initial skew
//         transformOrigin: "left center",
//       },
//       {
//         opacity: 1,
//         y: 0,
//         skewY: 0, // Back to normal
//         duration: 1,
//         ease: "power3.out",
//         scrollTrigger: {
//           trigger: el,
//           start: "top 90%",
//           end: "top 30%",
//           scrub: true, // ✅ Makes it smooth and tied to scroll
//         },
//       }
//     );
//   });
// }, []);


  return (
    <motion.div
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 1 }}
      id="services"
      className="w-full px-[0%] scroll-mt-20"
    >
   
    

       
    

      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.9 }}
        className="grid grid-cols-auto my-25"
      >

         <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.7 }}
          onMouseEnter={() => setCursorVariant("diff")}
          onMouseLeave={() => setCursorVariant("default")}
          className="text-center max-w-2xl mx-auto  font-Ovo service"
        >
          minim veniam, quis nostrud exercitation ullamco laboris...
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="text-center mb-2 text-5xl font-Poppins leading-25 service"
        >
         Lorem ipsum dolor sit amet <strong>sit amet...</strong>
        </motion.h1>
      </motion.div>

      <ParallaxBanner
        style={{ aspectRatio: "2 / 1" }}
        onMouseEnter={() => {
          setCursorVariant("text");
          setCursorText("View");
        }}
        onMouseLeave={() => {
          setCursorVariant("default");
          setCursorText("");
        }}
      >
        <ParallaxBannerLayer
          image="https://s3-us-west-2.amazonaws.com/s.cdpn.io/105988/banner.jpg"
          speed={-20}
        />
      </ParallaxBanner>
    </motion.div>
  );
};

export default Services;
