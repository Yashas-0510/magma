"use client";

import { motion } from "framer-motion";
import dynamic from "next/dynamic";

const MagmaScene = dynamic(() => import("../canvas/MagmaScene"), { ssr: false });

export default function CTA() {
  return (
    <section className="relative h-[80vh] w-full bg-primary flex items-center justify-center overflow-hidden">
      {/* Intense particle field burst for the finale */}
      <div className="absolute inset-0 z-0">
         <MagmaScene />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center flex flex-col items-center">
        <motion.div
           initial={{ opacity: 0, scale: 0.9, filter: "blur(10px)" }}
           whileInView={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
           viewport={{ once: true, margin: "-100px" }}
           transition={{ duration: 1, ease: "easeOut" }}
        >
          <h2 className="text-accent font-tagline text-2xl tracking-widest uppercase mb-6">Join Magma</h2>
          <h3 className="font-heading text-6xl md:text-8xl leading-[0.85] text-text uppercase mb-8">
            Your Dedication <br />
            <span className="text-glow-heavy text-energy">Meets Theirs.</span>
          </h3>
          <p className="font-sans text-xl text-text/80 mb-12 max-w-xl mx-auto">
            Karthik and Naveen are waiting. 5.0 stars doesn&apos;t happen by accident.
          </p>
          
          <button className="group relative px-8 md:px-12 py-4 md:py-6 bg-transparent overflow-hidden rounded-sm font-tagline text-xl md:text-3xl tracking-widest uppercase text-text transition-all w-full sm:w-auto">
            <div className="absolute inset-0 bg-accent transition-transform duration-500 origin-left scale-x-100 group-hover:scale-x-0" />
            <div className="absolute inset-0 bg-energy transition-transform duration-500 origin-right scale-x-0 group-hover:scale-x-100" />
            <span className="relative z-10 group-hover:text-primary transition-colors duration-200">
              Start Your Evolution
            </span>
          </button>
        </motion.div>
      </div>

      {/* SVG Filter for heat distortion on some text, if we want to apply to classes */}
      <svg className="hidden">
        <filter id="heat">
          <feTurbulence type="fractalNoise" baseFrequency="0.01 0.02" numOctaves="2" result="noise" />
          <feDisplacementMap in="SourceGraphic" in2="noise" scale="5" xChannelSelector="R" yChannelSelector="G" />
          <animate href="#heat" attributeName="baseFrequency" values="0.01 0.02; 0.015 0.03; 0.01 0.02" dur="3s" repeatCount="indefinite" />
        </filter>
      </svg>
      
      {/* Top gradient mask to blend with previous section */}
      <div className="absolute top-0 w-full h-32 bg-gradient-to-b from-secondary to-transparent z-20 pointer-events-none" />
    </section>
  );
}
