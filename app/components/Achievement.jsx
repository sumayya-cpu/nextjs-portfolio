import React from 'react';
import { useCursor } from "../context/CursorContext";
import { Parallax } from 'react-scroll-parallax';
import Image from "next/image";
import { assets } from './assets/assets'
import TiltImage from "./Tiltimage";


const Achievement = () => {
    const { setCursorVariant, setCursorText } = useCursor();
    
  return (
    
    <div
    className="w-full px-6 md:px-[12%] py-12 md:py-[7rem] scroll-mt-20">
        <div className='height-[5rem]'></div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16 mb-16">
          {/* Left Column - Image */}
         
          <div className="w-full h-full relative group overflow-hidden"
          onMouseEnter={() => {
            setCursorVariant("text");
            setCursorText("sass");
          }}
          onMouseLeave={() => {
            setCursorVariant("default");
            setCursorText("");
          }}
          >
              <h1 className="text-left pb-8 md:pb-[6rem] text-3xl sm:text-4xl md:text-[4vw] leading-tight font-Poppins skew-text"
         onMouseEnter={() => setCursorVariant("diff")}
         onMouseLeave={() => setCursorVariant("default")}
      >
       perspiciatis &<br />voluptatem 
      </h1>
      <div className="text-left font-Poppins text-base sm:text-lg md:text-[1.25vw] tracking-tight"
           onMouseEnter={() => setCursorVariant("diff")}
           onMouseLeave={() => setCursorVariant("default")}
        >
          <p className='skew-text'>
          Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium
           doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore 
           veritatis et quasi architecto beatae vitae dicta sunt explicabo. Nemo enim ipsam
          </p>
          <br />
          <p className='skew-text'>
        consectetur, adipisci velit, sed quia non numquam eius modi tempora incidunt ut 
        labore et dolore magnam aliquam quaerat voluptatem. Ut enim ad minima veniam, 
        quis nostrum exercitationem ullam corporis suscipit laboriosam, nisi ut aliquid ex ea commodi consequatur?
          </p>
        </div>
          </div>
         

          {/* Right Column - Empty (for now) */}
          <div className="w-full h-auto relative group overflow-hidden "
          onMouseEnter={() => {
            setCursorVariant("text");
            setCursorText("sos");
          }}
          onMouseLeave={() => {
            setCursorVariant("default");
            setCursorText("");
          }}>
             <Parallax speed={-20}>
            <TiltImage
              src={assets.achievement}
              alt="Description"
              className="w-full h-auto object-cover transition-transform duration-500 group-hover:scale-95 group-hover:-translate-y-2"
              style={{
                transition: 'transform 0.3s ease-in-out',
                transformOrigin: 'center', // Ensures scaling from center
              }}
            />
            </Parallax>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16">
          {/* Left Column - Image */}
         
          <div className="w-full h-full relative group overflow-hidden"
          onMouseEnter={() => {
            setCursorVariant("text");
            setCursorText("sass");
          }}
          onMouseLeave={() => {
            setCursorVariant("default");
            setCursorText("");
          }}
          >
              <h1 className="text-left pb-6 text-3xl sm:text-4xl md:text-[4vw] leading-tight font-Poppins skew-text"
         onMouseEnter={() => setCursorVariant("diff")}
         onMouseLeave={() => setCursorVariant("default")}
      >
       01 unde<br /> omnis. 
      </h1>
     
          </div>
         

          {/* Right Column - Empty (for now) */}
          <div className="w-full h-auto group relative overflow-hidden  md:mt-20"
          onMouseEnter={() => {
            setCursorVariant("text");
            setCursorText("sos");
          }}
          onMouseLeave={() => {
            setCursorVariant("default");
            setCursorText("");
          }}>
             <div className="text-left font-Poppins text-base sm:text-lg md:text-[1.25vw] tracking-tight"
           onMouseEnter={() => setCursorVariant("diff")}
           onMouseLeave={() => setCursorVariant("default")}
        >
          <p className='skew-text'>
          consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
           Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip 
           ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur
          </p>
          <br />
          <p className='skew-text'>
         emo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit, 
         <b>s</b>ed quia <b>c</b>onsequuntur magni <b>m</b>olores eos <b>q</b>ui ratione voluptatem
          </p>
        </div>
          </div>
        </div>
    
  </div>
  )
}

export default Achievement