import { useEffect, useRef } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Mousewheel, FreeMode } from 'swiper/modules';
import 'swiper/css'; 
import 'swiper/css/navigation'; 
import 'swiper/css/pagination';
import { useCursor } from "../context/CursorContext";

const SwiperSlider = ({ slidesData, isInView }) => {
  const { setCursorVariant, setCursorText } = useCursor();
  const swiperRef = useRef(null);

  useEffect(() => {
    const handleWheel = (e) => {
      if (swiperRef.current && swiperRef.current.swiper && isInView) {
        if (e.deltaY > 0) {
          swiperRef.current.swiper.slideNext();
        } else {
          swiperRef.current.swiper.slidePrev();
        }
      }
    };

    if (isInView) {
      window.addEventListener('wheel', handleWheel);
    } else {
      window.removeEventListener('wheel', handleWheel);
    }

    return () => {
      window.removeEventListener('wheel', handleWheel);
    };
  }, [isInView]);

  return (
    <div id="swiper-slider" className="w-full px-4 sm:px-6 md:px-8">
      <Swiper
        ref={swiperRef}
        modules={[Mousewheel, FreeMode]}
        spaceBetween={16}
        slidesPerView={1}
        loop={true}
        speed={1000}
        direction="horizontal"
        freeMode={true}
        mousewheel={{
          forceToAxis: true,
          invert: false,
        }}
        breakpoints={{
          640: { slidesPerView: 1 },
          768: { slidesPerView: 2, spaceBetween: 20 },
          1024: { slidesPerView: 3, spaceBetween: 24 },
        }}
      >
        {slidesData.map((slide, index) => (
          <SwiperSlide
            key={index}
            className="p-2 sm:p-4"
            onMouseEnter={() => {
              setCursorVariant("text");
              setCursorText("Drag");
            }}
            onMouseLeave={() => {
              setCursorVariant("default");
              setCursorText("");
            }}
          >
            <div className="w-full h-auto overflow-hidden">
              <img
                src={slide.src.src}
                alt={slide.alt || `Slide ${index + 1}`}
                className="w-full h-[200px] sm:h-[250px] md:h-[300px] object-cover rounded-xl"
              />
              <h2 className="mt-4 text-lg sm:text-xl md:text-2xl font-semibold uppercase text-left text-white font-Poppins leading-snug">
                {slide.heading}
              </h2>
              <p className='font-Poppins text-gray-400 text-sm sm:text-base'>
                {slide.subheading}
              </p>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default SwiperSlider;
