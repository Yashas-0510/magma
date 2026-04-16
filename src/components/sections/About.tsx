"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

export default function About() {
  const containerRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const y1 = useTransform(scrollYProgress, [0, 1], ["0%", "20%"]);
  const y2 = useTransform(scrollYProgress, [0, 1], ["0%", "-20%"]);

  return (
    <section ref={containerRef} className="relative py-32 bg-primary w-full overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        
        {/* Left Side: Editorial Content */}
        <div className="space-y-8 z-10">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <h2 className="text-accent font-tagline text-2xl tracking-widest uppercase mb-4">The People</h2>
            <h3 className="font-heading text-5xl md:text-7xl leading-[0.9] uppercase text-text">
              Karthik and Naveen <br />
              <span className="text-secondary text-stroke-accent">don&apos;t just train you.</span> <br />
              They dedicate themselves to you.
            </h3>
          </motion.div>

          <motion.div 
             initial={{ opacity: 0, y: 30 }}
             whileInView={{ opacity: 1, y: 0 }}
             viewport={{ once: true, margin: "-100px" }}
             transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
             className="text-text/70 font-sans text-lg md:text-xl space-y-6 max-w-lg"
          >
            <p>
              Karthik bought the gym because he couldn&apos;t find one worth staying in. He didn&apos;t want another generic fitness center; he wanted a place where the atmosphere itself drives you to do one more rep.
            </p>
            <p>
              Naveen ensures your daily routine is aligned with your limits, pushing them mathematically, safely, and relentlessly. The equipment is spotless. The environment is pure focus.
            </p>
            <p className="text-accent/80 font-bold uppercase tracking-wider text-sm">
              This is what happens when owners actually care.
            </p>
          </motion.div>
        </div>

        {/* Right Side: Imagery Parallax (Mockups) */}
        <div className="relative flex flex-col md:block h-auto md:h-[600px] w-full items-center justify-center gap-6 mt-8 md:mt-0">
          {/* Main Portrait Placeholder */}
          <motion.div 
            style={{ y: y1 }}
            className="relative md:absolute md:right-0 w-[90%] md:w-[80%] h-[350px] md:h-[80%] bg-secondary rounded-lg overflow-hidden border border-accent/20 box-glow"
          >
            <div className="absolute inset-0 bg-gradient-to-t from-primary/80 to-transparent" />
            <img 
              src="https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?q=80&w=2070&auto=format&fit=crop" 
              alt="Gym Owner Karthik"
              className="w-full h-full object-cover opacity-80 mix-blend-luminosity hover:mix-blend-normal transition-all duration-700" 
            />
            <div className="absolute bottom-6 left-6">
              <p className="font-tagline text-3xl text-text uppercase">Karthik</p>
              <p className="font-sans text-accent text-sm uppercase tracking-widest">Owner / Visionary</p>
            </div>
          </motion.div>

          {/* Secondary Portrait Placeholder */}
          <motion.div 
            style={{ y: y2 }}
            className="relative md:absolute md:left-0 md:bottom-0 w-[80%] md:w-[50%] h-[250px] md:h-[50%] bg-secondary rounded-lg overflow-hidden border border-energy/20 shadow-2xl z-20"
          >
             <div className="absolute inset-0 bg-gradient-to-t from-primary/80 to-transparent" />
            <img 
              src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=1470&auto=format&fit=crop" 
              alt="Trainer Naveen"
              className="w-full h-full object-cover opacity-80 mix-blend-luminosity hover:mix-blend-normal transition-all duration-700" 
            />
             <div className="absolute bottom-4 left-4">
              <p className="font-tagline text-2xl text-text uppercase">Naveen</p>
              <p className="font-sans text-accent text-xs uppercase tracking-widest">Head Trainer</p>
            </div>
          </motion.div>
        </div>

      </div>
    </section>
  );
}
