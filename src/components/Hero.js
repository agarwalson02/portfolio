import React, { useEffect, useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import './Hero.css';

const Hero = () => {
  const [titleNumber, setTitleNumber] = useState(0);
  const titles = useMemo(() => ["new", "beautiful", "helpful", "advanced", "creative"], []);

  useEffect(() => {
    const timeoutId = setTimeout(() => {
      if (titleNumber === titles.length - 1) {
        setTitleNumber(0);
      } else {
        setTitleNumber(titleNumber + 1);
      }
    }, 2000);
    return () => clearTimeout(timeoutId);
  }, [titleNumber, titles]);

  return (
    <section className="hero-section">
      <div className="hero-grid container mx-auto">
        <div className="hero-left">
          <div className="hero-text-wrapper">
            <h1 className="text-4xl md:text-6xl lg:text-7xl tracking-tighter font-bold text-white mb-8">
              <span className="block mb-6">HI, I'm Kartikey Agarwal</span>
              <div className="inline-flex flex-wrap items-center gap-x-3 w-full">
                <span className="whitespace-nowrap">Always building something</span>
                <div className="relative h-[1.2em] inline-flex items-center min-w-[150px] md:min-w-[200px]">
                  {titles.map((title, index) => (
                    <motion.span
                      key={index}
                      className="absolute left-0 font-semibold text-purple-400 whitespace-nowrap"
                      initial={{ opacity: 0, y: "100%" }}
                      transition={{ type: "spring", stiffness: 50 }}
                      animate={
                        titleNumber === index
                          ? {
                              y: 0,
                              opacity: 1,
                            }
                          : {
                              y: titleNumber > index ? "-150%" : "150%",
                              opacity: 0,
                            }
                      }
                    >
                      {title}
                    </motion.span>
                  ))}
                </div>
              </div>
            </h1>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5, duration: 1 }}
              className="hero-subtitle mb-8 text-neutral-300 text-lg md:text-xl"
            >
              Full Stack Developer | AI Enthusiast | Creative Problem Solver
            </motion.p>
            
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1, duration: 1 }}
              className="hero-cta"
            >
              <a href="#timeline" className="cta-button">Explore My Journey</a>
            </motion.div>
          </div>
        </div>

        <div className="hero-right">
          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1 }}
            className="hero-image-container"
          >
            <div className="image-blob">
              <img src="/me.jpg" alt="Kartikey Agarwal" className="hero-profile-img" />
            </div>
            {/* Added a decorative element */}
            <div className="image-decoration"></div>
          </motion.div>
        </div>
      </div>
      
      <div className="scroll-indicator">
        <div className="mouse"></div>
      </div>
    </section>
  );
};


export default Hero;

