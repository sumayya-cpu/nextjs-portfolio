"use client";

import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { useCursor } from "../context/CursorContext";

const CustomCursor = () => {
  const { cursorVariant, cursorText } = useCursor();
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const mouseMove = (e) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener("mousemove", mouseMove);
    return () => window.removeEventListener("mousemove", mouseMove);
  }, []);

  const variants = {
    default: { x: mousePosition.x - 16, y: mousePosition.y - 16, height: 32, width: 32, borderRadius: "50%", backgroundColor: "white", mixBlendMode: "normal" },
    diff: { x: mousePosition.x - 75, y: mousePosition.y - 75, height: 150, width: 150, backgroundColor: "white", mixBlendMode: "difference",borderRadius: "50%" },
    text: { x: mousePosition.x - 50, y: mousePosition.y - 50, height: 100, width: 100, backgroundColor: "rgba(255,255,255,0.6)", borderRadius: "50%", display: "flex", justifyContent: "center", alignItems: "center", fontSize: "16px", fontWeight: "bold", color: "#000" },
    video: { x: mousePosition.x - 16, y: mousePosition.y - 16, height: 40, width: 40, backgroundColor: "transparent" },
  };

  return (
    <motion.div className="fixed top-0 left-0 pointer-events-none z-50 flex items-center justify-center" variants={variants} animate={cursorVariant} style={{ position: "fixed" }}>
      {cursorVariant === "video" && <img src="/video.png" alt="Video Icon" width={40} height={40} />}
      {cursorVariant === "text" && <span>{cursorText}</span>}
    </motion.div>
  );
};

export default CustomCursor;
