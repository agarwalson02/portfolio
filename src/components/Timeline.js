"use client";
import {
  useScroll,
  useTransform,
  motion,
} from "framer-motion";
import React, { useEffect, useRef, useState } from "react";
import { cn } from "../lib/utils";
import { FaGraduationCap, FaBriefcase, FaHome, FaRobot } from 'react-icons/fa';

const TimelineComponent = ({ data }) => {
  const ref = useRef(null);
  const containerRef = useRef(null);
  const [height, setHeight] = useState(0);

  useEffect(() => {
    if (ref.current) {
      const rect = ref.current.getBoundingClientRect();
      setHeight(rect.height);
    }
  }, [ref]);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 10%", "end 50%"],
  });

  const heightTransform = useTransform(scrollYProgress, [0, 1], [0, height]);
  const opacityTransform = useTransform(scrollYProgress, [0, 0.1], [0, 1]);

  return (
    <div
      className={cn("w-full bg-neutral-950 font-sans md:px-10", "relative")}
      ref={containerRef}
      id="timeline"
    >
      <div className="max-w-7xl mx-auto py-20 px-4 md:px-8 lg:px-10">
        <h2 className="text-2xl md:text-5xl mb-4 text-white max-w-4xl font-bold">
          My Journey
        </h2>
        <p className="text-neutral-300 text-sm md:text-base max-w-sm">
          A timeline of my professional and educational journey through the years.
        </p>
      </div>

      <div ref={ref} className="relative max-w-7xl mx-auto pb-20">
        {data.map((item, index) => (
          <div
            key={index}
            className="flex justify-start pt-10 md:pt-40 md:gap-10"
          >
            <div className="sticky flex flex-col md:flex-row z-40 items-center top-40 self-start max-w-xs lg:max-w-sm md:w-full">
              <div className="h-10 absolute left-3 md:left-3 w-10 rounded-full bg-black flex items-center justify-center">
                <div className="h-4 w-4 rounded-full bg-neutral-800 border border-neutral-700 p-2" />
              </div>
              <h3 className="hidden md:block text-xl md:pl-20 md:text-5xl font-bold text-neutral-500 ">
                {item.title}
              </h3>
            </div>

            <div className="relative pl-20 pr-4 md:pl-4 w-full">
              <h3 className="md:hidden block text-2xl mb-4 text-left font-bold text-neutral-500">
                {item.title}
              </h3>
              {item.content}
            </div>
          </div>
        ))}
        <div
          style={{
            height: height + "px",
          }}
          className="absolute md:left-8 left-8 top-0 overflow-hidden w-[2px] bg-[linear-gradient(to_bottom,var(--tw-gradient-stops))] from-transparent from-[0%] via-neutral-700 to-transparent to-[99%] [mask-image:linear-gradient(to_bottom,transparent_0%,black_10%,black_90%,transparent_100%)]"
        >
          <motion.div
            style={{
              height: heightTransform,
              opacity: opacityTransform,
            }}
            className="absolute inset-x-0 top-0 w-[2px] bg-gradient-to-t from-purple-500 via-blue-500 to-transparent from-[0%] via-[10%] rounded-full"
          />
        </div>
      </div>
    </div>
  );
};

const Timeline = () => {
  const data = [
    {
      title: "2020",
      content: (
        <div>
          <p className="text-neutral-200 text-xs md:text-sm font-normal mb-8">
            Successfully completed my high school education with excellence.
          </p>
          <div className="flex items-center gap-4 text-purple-500">
             <FaGraduationCap size={40} />
             <span className="text-lg font-semibold text-white">Completed School</span>
          </div>
        </div>
      ),
    },
    {
      title: "2020-2024",
      content: (
        <div>
          <p className="text-neutral-200 text-xs md:text-sm font-normal mb-8">
            Pursued my degree in Computer Science, building strong foundations in programming and software development.
          </p>
          <div className="flex items-center gap-4 text-purple-500">
             <FaGraduationCap size={40} />
             <span className="text-lg font-semibold text-white">College Years</span>
          </div>
        </div>
      ),
    },
    {
      title: "2024",
      content: (
        <div>
          <p className="text-neutral-200 text-xs md:text-sm font-normal mb-8">
            Started my professional journey as a developer at Hexaware Technologies, working on enterprise-level applications and gaining valuable industry experience.
          </p>
          <div className="flex items-center gap-4 text-purple-500">
             <FaBriefcase size={40} />
             <span className="text-lg font-semibold text-white">Hexaware Technologies</span>
          </div>
        </div>
      ),
    },
    {
      title: "2024-2025",
      content: (
        <div>
          <p className="text-neutral-200 text-xs md:text-sm font-normal mb-8">
            Took a strategic break to work with family business while simultaneously upskilling in AI, Machine Learning, and modern technologies.
          </p>
          <div className="flex items-center gap-4 text-purple-500">
             <FaHome size={40} />
             <span className="text-lg font-semibold text-white">Career Break & Family Business</span>
          </div>
        </div>
      ),
    },
    {
      title: "2025-Present",
      content: (
        <div>
          <p className="text-neutral-200 text-xs md:text-sm font-normal mb-8">
            Deep diving into AI/ML technologies, building intelligent applications and expanding expertise in full-stack development.
          </p>
          <div className="flex items-center gap-4 text-purple-500">
             <FaRobot size={40} />
             <span className="text-lg font-semibold text-white">AI & Full Stack Development</span>
          </div>
        </div>
      ),
    },
  ];

  return <TimelineComponent data={data} />;
};

export default Timeline;
