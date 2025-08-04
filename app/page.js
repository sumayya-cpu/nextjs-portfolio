'use client'
import Image from "next/image";
import Navbar from "./components/Navbar"
import Header from "./components/Header"
import About from "./components/About"
import Services from "./components/Services"
import Work from "./components/Work"
import Contact from "./components/Contact";
import Footer from "./components/Footer"
import Awards from "./components/Awards";
import Experience from "./components/Experience";
import Achievement from "./components/Achievement";
import Team from "./components/Team";
import Methodology from "./components/Methodology";
import { useEffect, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import LastSection from "./components/LastSection";

export default function Home() {

  const [isDarkMode, setIsDarkMode] = useState(false);

gsap.registerPlugin(ScrollTrigger);

useEffect(() => {
  // Select all text elements excluding those inside #contact
  const allTextEls = gsap.utils.toArray(".skew-text");
  const filteredEls = allTextEls.filter(el => !el.closest("#contact"));

  // Prepare quickSetter for performance
  const skewSetter = gsap.quickSetter(filteredEls, "skewY", "deg");

  // Clamp skew between -10 and 10 degrees
  const clamp = gsap.utils.clamp(-6, 6);

  // Proxy object to store current skew value for smooth tweening
  let proxy = { skew: 0 };

  ScrollTrigger.create({
    onUpdate: (self) => {
      // Get scroll velocity, invert to skew in scroll direction
      let skew = clamp(self.getVelocity() / -100);

      // Only update if the new skew is bigger than current (avoid jitter)
      if (Math.abs(skew) > Math.abs(proxy.skew)) {
        proxy.skew = skew;

        // Tween back to 0 smoothly when scroll slows/stops
        gsap.to(proxy, {
          skew: 0,
          duration: 0.8,
          ease: "power3.out",
          overwrite: true,
          onUpdate: () => skewSetter(proxy.skew),
        });
      }
    },
  });

  // Set initial styles for all filtered elements
  gsap.set(filteredEls, { transformOrigin: "left center", force3D: true });
}, []);

  

  useEffect(()=>{
    if(localStorage.theme === 'dark' || (!('theme' in localStorage) && 
    window.matchMedia('(prefers-color-schem:dark)').matches)){
      setIsDarkMode(true)
    } else {
      setIsDarkMode(false)
    }
  },[])
  useEffect(()=>{
    if(isDarkMode){
      document.documentElement.classList.add('dark')
      localStorage.theme = 'dark';
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.theme = '';
    }

  },[isDarkMode])

  return (
    <>
    <Navbar isDarkMode={isDarkMode} setIsDarkMode={setIsDarkMode}/>
    <Header isDarkMode={isDarkMode}/>
    <About isDarkMode={isDarkMode}/>
    <Services isDarkMode={isDarkMode}/>
    <Work isDarkMode={isDarkMode}/>
    <Awards isDarkMode={isDarkMode} />
    <Experience isDarkMode={isDarkMode} />
    <Achievement isDarkMode={isDarkMode} />
    <Team isDarkMode={isDarkMode} />
    <Methodology isDarkMode={isDarkMode} />
    <LastSection isDarkMode={isDarkMode} />
    {/* <Contact isDarkMode={isDarkMode}/> */}
    <Footer isDarkMode={isDarkMode}/>
    
    </>
  );
}
