import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import { assets } from "./assets/assets";
import { ParallaxBanner, ParallaxBannerLayer } from "react-scroll-parallax";
import SwiperSlider from './SwiperSlider'
import { useCursor } from "../context/CursorContext";
const MotionImage = motion(Image);


const slidesData = [
  { src: assets.first, alt: 'Image 1', heading: "incididunt", subheading: "labore"},
  { src: assets.second, alt: 'Image 2', heading: "do eiusmod", subheading: "dolor sit amet"},
  { src: assets.third, alt: 'Image 3', heading: "adipiscing elit", subheading: "magna" },
  { src: assets.fourth, alt: 'Image 4', heading: "Sed ut perspiciatis", subheading: "fugiat nulla"},
  { src: assets.fifth, alt: 'Image 5' , heading: "Ipsum dolor", subheading: "adipiscing elit"},
  { src: assets.sixth, alt: 'Image 6', heading: "Excepteur sint occaecat", subheading: "Excepteur sint occaecat" },
  { src: assets.seventh, alt: 'Image 7', heading: "Excepteur sint", subheading: "Sed ut perspiciatis"},
  { src: assets.eighth, alt: 'Image 8', heading: "eiusmod", subheading: "dolore magna" },
];

const Awards = () => {
  const { setCursorVariant, setCursorText } = useCursor();
  const [isInView, setIsInView] = useState(false);

  const handleIntersection = (entries) => {
    const entry = entries[0];
    if (entry.isIntersecting) {
      setIsInView(true);
    } else {
      setIsInView(false);
    }
  };

  useEffect(() => {
    const observer = new IntersectionObserver(handleIntersection, {
      threshold: 0.5, // Trigger when 50% of the element is in view
    });

    const swiperSliderElement = document.getElementById('swiper-slider');
    if (swiperSliderElement) {
      observer.observe(swiperSliderElement);
    }

    return () => {
      observer.disconnect();
    };
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 1 }}
      className="relative w-full h-full overflow-hidden py-20 px-[2%]"
    >
      <motion.div
         // Smooth initial transition
        className="flex flex-col justify-center items-center my-20"
      >
        <ParallaxBanner className="min-h-[500px] max-w-5xl">
<ParallaxBannerLayer speed={-20}>
  <div className="relative w-full h-full">
    <motion.div
      className="w-full h-full"
      initial={{ opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 0.8 }}
      whileHover={{ scale: 1 }}
      transition={{ duration: 0.8, ease: [0.4, 0, 0.2, 1] }}
      style={{ overflow: "hidden" }}
    >
      <Image
        src={assets.service}
        alt="Award Image"
        layout="fill"
        objectFit="cover"
      />
    </motion.div>
  </div>
</ParallaxBannerLayer>

        </ParallaxBanner>
      </motion.div>
       <motion.h1
                initial={{ opacity: 0, y: -20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.3 }}
                className="text-center mb-2 text-5xl font-Poppins leading-25 service py-15"
              >
               Lorem ipsum dolor sit amet <strong>sit amet...</strong>
              </motion.h1>

      {/* Pass the 'isInView' state to SwiperSlider to control mousewheel scrolling */}
      <SwiperSlider slidesData={slidesData} isInView={isInView} />
    </motion.div>
  );
};

export default Awards;