"use client";

import React, { useRef, useState } from 'react';
import { useCursor } from "../context/CursorContext";
import { Parallax } from 'react-scroll-parallax';
import Image from "next/image";
import { assets } from './assets/assets';
import TiltImage from "./Tiltimage";

const Experience = () => {
  const { setCursorVariant, setCursorText } = useCursor();

  // State for transforms
  const [leftTransform, setLeftTransform] = useState("perspective(700px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)");
  const [rightTransform, setRightTransform] = useState("perspective(700px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)");

  const leftImageRef = useRef(null);
  const rightImageRef = useRef(null);

  const handleMouseMove = (event, ref, setTransform) => {
    if (!ref.current) return;

    const { left, top, width, height } = ref.current.getBoundingClientRect();
    const relativeX = (event.clientX - left) / width;
    const relativeY = (event.clientY - top) / height;

    const tiltX = (relativeY - 0.5) * 10; // vertical tilt
    const tiltY = (relativeX - 0.5) * -10; // horizontal tilt

    const newTransform = `perspective(700px) rotateX(${tiltX}deg) rotateY(${tiltY}deg) scale3d(0.95, 0.95, 0.95)`;
    setTransform(newTransform);
  };

  const resetTransform = (setTransform) => {
    setTransform("perspective(700px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)");
  };

  return (
    <div className="w-full px-6 md:px-[12%] py-12 md:py-[7rem] scroll-mt-20">
      
      {/* Heading */}
      <h1
        className="text-left pb-8 md:pb-[6rem] text-3xl sm:text-4xl md:text-[4.425vw] leading-[120%] font-Poppins skew-text"
        onMouseEnter={() => setCursorVariant("diff")}
        onMouseLeave={() => setCursorVariant("default")}
      >
        sed do - tempor<br />incididunt ut labore
      </h1>

      {/* Overview Section */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-0">
        <div>
          <h2 className="text-left font-Poppins text-base md:text-[1.25vw] font-semibold">
            ut labore
          </h2>
        </div>
        <div
          className="text-left font-Poppins text-sm sm:text-base md:text-[1.25vw] tracking-tight md:tracking-[-.03vw]"
          onMouseEnter={() => setCursorVariant("diff")}
          onMouseLeave={() => setCursorVariant("default")}
        >
          <p className="skew-text">
            sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad 
            minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor 
          </p>
          <br />
          <p className="skew-text">
            Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium 
            doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi
          </p>
        </div>
      </div>

      {/* Image Section */}
      <div className="relative w-full pt-10 md:pt-20 mt-12 md:mt-[7rem]">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-6">
          
          {/* Left Image */}
          <div
            ref={leftImageRef}
            className="w-full h-full relative group overflow-hidden cursor-pointer"
            style={{ transform: leftTransform, transition: "transform 0.2s ease" }}
            onMouseMove={(e) => handleMouseMove(e, leftImageRef, setLeftTransform)}
            onMouseLeave={() => {
              resetTransform(setLeftTransform);
              setCursorVariant("default");
              setCursorText("");
            }}
            onMouseEnter={() => {
              setCursorVariant("text");
              setCursorText("sass");
            }}
          >
            <Parallax speed={-20}>
              <TiltImage
                src={assets.newphoto1}
                alt="Haspr Studio"
                className="w-full h-auto object-cover"
                priority
              />
            </Parallax>
          </div>

          {/* Right Image */}
          <div
            ref={rightImageRef}
            className="w-full h-full relative group overflow-hidden mt-8 md:mt-[7rem] md:ml-10 pb-10 cursor-pointer"
            style={{ transform: rightTransform, transition: "transform 0.2s ease" }}
            onMouseMove={(e) => handleMouseMove(e, rightImageRef, setRightTransform)}
            onMouseLeave={() => {
              resetTransform(setRightTransform);
              setCursorVariant("default");
              setCursorText("");
            }}
            onMouseEnter={() => {
              setCursorVariant("text");
              setCursorText("sos");
            }}
          >
            <Parallax speed={-20}>
              <TiltImage
                src={assets.newphoto2}
                alt="sumayya"
                className="w-full h-auto object-cover"
                priority
              />
            </Parallax>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Experience;
