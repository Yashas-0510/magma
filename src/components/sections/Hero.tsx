"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, Variants } from "framer-motion";
import dynamic from "next/dynamic";

const MagmaScene = dynamic(() => import("../canvas/MagmaScene"), { ssr: false });

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  const textVariants: Variants = {
    hidden: { opacity: 0, y: 50 },
    visible: (custom: number) => ({
      opacity: 1,
      y: 0,
      transition: { delay: custom * 0.2, duration: 0.8, ease: [0.21, 0.47, 0.32, 0.98] as [number, number, number, number] },
    }),
  };

  return (
    <section ref={containerRef} className="relative h-screen w-full overflow-hidden bg-primary flex items-center justify-center">
      <MagmaScene />
      
      <motion.div 
        style={{ y, opacity }}
        className="relative z-10 w-full max-w-7xl mx-auto px-6 md:px-12 flex flex-col items-center text-center mt-20"
      >
        <motion.div 
          custom={0}
          initial="hidden"
          animate="visible"
          variants={textVariants}
          className="flex items-center space-x-2 text-accent font-tagline tracking-widest uppercase mb-4"
        >
          <span>RHCS Layout, Nagarabhavi</span>
          <span className="w-1.5 h-1.5 bg-accent rounded-full animate-pulse" />
          <span>Bangalore</span>
        </motion.div>

        <motion.h1 
          custom={1}
          initial="hidden"
          animate="visible"
          variants={textVariants}
          className="font-heading text-4xl sm:text-6xl md:text-8xl lg:text-9xl text-glow-heavy leading-[0.9] md:leading-[0.85] tracking-tight uppercase max-w-5xl"
        >
          5.0 Stars. 318 Reviews. <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-br from-accent via-energy to-accent block mt-2 md:mt-0">
            And Karthik&apos;s Dedication Behind Every One.
          </span>
        </motion.h1>

        <motion.p 
          custom={2}
          initial="hidden"
          animate="visible"
          variants={textVariants}
          className="mt-8 text-lg md:text-xl text-text/80 max-w-2xl font-sans"
        >
          Clean facility. Great atmosphere. Karthik (owner) and Naveen keep you motivated every single day.
        </motion.p>

        <motion.div 
          custom={3}
          initial="hidden"
          animate="visible"
          variants={textVariants}
          className="mt-12 flex flex-col sm:flex-row items-center gap-4 sm:gap-6 w-full px-4 sm:px-0 justify-center"
        >
          <button className="w-full sm:w-auto px-6 py-4 bg-accent hover:bg-energy transition-colors text-primary font-tagline text-lg sm:text-2xl tracking-wider uppercase rounded-sm shadow-[0_0_20px_rgba(255,107,44,0.4)] whitespace-normal sm:whitespace-nowrap">
            Train with Karthik & Naveen
          </button>
          <button className="w-full sm:w-auto px-6 py-4 bg-transparent border border-accent/30 hover:border-accent transition-colors text-text font-tagline text-lg sm:text-2xl tracking-wider uppercase rounded-sm">
            See the Facility
          </button>
        </motion.div>
      </motion.div>

      {/* Fade out bottom gradient */}
      <div className="absolute bottom-0 w-full h-32 bg-gradient-to-t from-primary to-transparent z-20 pointer-events-none" />
    </section>
  );
}
