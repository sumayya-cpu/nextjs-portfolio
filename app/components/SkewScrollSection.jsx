"use client";

import { useRef, useEffect } from "react";

const SkewScrollSection = ({ children, className = "" }) => {
  const sectionRef = useRef(null);
  let currentPos = 0; // Track current scroll position

  useEffect(() => {
    const handleScroll = () => {
      const newPos = window.scrollY;
      const diff = newPos - currentPos;
      const speed = diff * 0.4;

      if (sectionRef.current) {
        sectionRef.current.style.transform = `translate3dY(${speed}deg)`;
      }

      currentPos = newPos;
    };

    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <section ref={sectionRef} className={`transition-transform duration-300 ${className}`}>
      {children}
    </section>
  );
};

export default SkewScrollSection;
