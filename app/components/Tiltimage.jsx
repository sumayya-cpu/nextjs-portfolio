"use client";

import React, { useRef, useState } from "react";
import Image from "next/image";

const TiltImage = ({ src, alt, className, onEnterText, onCursorVariant }) => {
  const [transform, setTransform] = useState(
    "perspective(700px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)"
  );
  const imageRef = useRef(null);

  const handleMouseMove = (event) => {
    const { left, top, width, height } = imageRef.current.getBoundingClientRect();
    const relativeX = (event.clientX - left) / width;
    const relativeY = (event.clientY - top) / height;

    const tiltX = (relativeY - 0.5) * 10;
    const tiltY = (relativeX - 0.5) * -10;

    setTransform(
      `perspective(700px) rotateX(${tiltX}deg) rotateY(${tiltY}deg) scale3d(0.95, 0.95, 0.95)`
    );
  };

  const resetTransform = () => {
    setTransform("perspective(700px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)");
  };

  return (
    <div
      ref={imageRef}
      className={`relative overflow-hidden cursor-pointer ${className}`}
      style={{ transform, transition: "transform 0.2s ease" }}
      onMouseMove={handleMouseMove}
      onMouseLeave={resetTransform}
      onMouseEnter={onCursorVariant || (() => {})}
    >
      <Image src={src} alt={alt} className="w-full h-auto object-cover" priority />
    </div>
  );
};

export default TiltImage;
