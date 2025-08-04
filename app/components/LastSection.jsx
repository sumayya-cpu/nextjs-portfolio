import { useState, useEffect } from 'react';
import { motion } from 'motion/react';


const LastSection = () => {
  const [particles, setParticles] = useState([]);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    // Generate 10 particles at random positions
    const particleArray = [];
    for (let i = 0; i < 10; i++) {
      const randomLeft = Math.floor(Math.random() * 100); // Random position for X-axis (left)
      const randomDelay = Math.floor(Math.random() * 5) + 3; // Random animation delay
      const randomEmoji = ['Bonjour', 'Hola', 'Asalaam', 'hello'][Math.floor(Math.random() * 4)]; // Random emoji
      const randomDuration = Math.floor(Math.random() * 2) + 3; // Random duration for speed
      particleArray.push({
        id: i,
        left: `${randomLeft}%`,
        emoji: randomEmoji,
        delay: `${randomDelay}s`,
        duration: `${randomDuration}s`,
      });
    }
    setParticles(particleArray);

    // Track mouse movement
    const handleMouseMove = (e) => {
      setMousePosition({
        x: e.clientX,
        y: e.clientY,
      });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 1 }}
      id="work"
      className="relative w-full h-full overflow-hidden py-20"
    >
      <motion.h1
        initial={{ opacity: 0, y: -20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.3 }}
        className="text-center text-[7.25vw] font-Poppins mt-20 mb-20 leading-[115%] font-semibold"
      >
        adipisci velit, sed <br />
        quia non numquam
      </motion.h1>

      <div className="aerosol-hover-balls">
        <div
          className="balls ball-3"
          style={{
            transform: `translate(calc(${mousePosition.x}px - 17vw), calc(${mousePosition.y}px - 17vw))`,
            zIndex: -30,
          }}
        ></div>
        <div
          className="balls ball-2"
          style={{
            transform: `translate(calc(${mousePosition.x}px - 17vw), calc(${mousePosition.y}px - 17vw))`,
            zIndex: -40,
          }}
        ></div>
        <div
          className="balls ball-1"
          style={{
            transform: `translate(calc(${mousePosition.x}px - 17vw), calc(${mousePosition.y}px - 17vw))`,
            zIndex: -50,
          }}
        ></div>
      </div>

      <div className="absolute top-0 left-0 w-full h-full">
        {particles.map((particle) => (
          <div
            key={particle.id}
            className={`absolute opacity-80 text-3xl d-${particle.id}`}
            style={{
              left: particle.left,
              animation: `moveUp ${particle.duration} ease-in-out ${particle.delay} infinite`,
            }}
          >
            {particle.emoji}
          </div>
        ))}
      </div>

    
    </motion.div>
  );
};

export default LastSection;


