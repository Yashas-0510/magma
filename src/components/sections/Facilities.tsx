"use client";

import { useRef } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, useGSAP);
}

const facilityImages = [
  { src: "https://images.unsplash.com/photo-1540497077202-7c8a3999166f?q=80&w=2070&auto=format&fit=crop", title: "Spotless Floors" },
  { src: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=1470&auto=format&fit=crop", title: "Premium Dumbbells" },
  { src: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?q=80&w=2070&auto=format&fit=crop", title: "Heavy Duty Racks" },
  { src: "https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?q=80&w=2070&auto=format&fit=crop", title: "Dedicated Cardio" },
];

export default function Facilities() {
  const sectionRef = useRef<HTMLElement>(null);
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const section = sectionRef.current;
    const scrollContainer = scrollContainerRef.current;
    if (!section || !scrollContainer) return;

    const mm = gsap.matchMedia();

    mm.add("(min-width: 768px)", () => {
      // Get the amount to scroll horizontally
      const getScrollAmount = () => {
        const scrollWidth = scrollContainer.scrollWidth;
        return -(scrollWidth - window.innerWidth);
      };

      const tween = gsap.to(scrollContainer, {
        x: getScrollAmount,
        ease: "none",
      });

      ScrollTrigger.create({
        trigger: section,
        start: "top top",
        end: () => `+=${getScrollAmount() * -1}`,
        pin: true,
        animation: tween,
        scrub: 1,
        invalidateOnRefresh: true,
      });
    });

    return () => mm.revert();
  }, { scope: sectionRef });

  return (
    <section ref={sectionRef} className="relative md:h-screen bg-primary overflow-hidden w-full flex flex-col md:flex-row items-center py-24 md:py-0">
      
      {/* Absolute intro text fixed during pin */}
      <div className="md:absolute relative mb-12 md:mb-0 top-auto md:top-24 left-6 md:left-12 z-20 md:pointer-events-none w-full px-6 md:px-0">
        <h2 className="text-energy font-tagline text-xl md:text-2xl tracking-widest uppercase mb-2">The Facility</h2>
        <h3 className="font-heading text-5xl md:text-7xl leading-[0.9] text-text uppercase">
          Spotless.<br /> Fully Equipped.<br />
          <span className="text-secondary text-stroke-accent">Every Machine.</span>
        </h3>
      </div>

      <div ref={scrollContainerRef} className="flex flex-col md:flex-row h-auto md:h-[60vh] gap-8 px-6 md:px-[50vw] items-center md:will-change-transform w-full md:w-max">
        {facilityImages.map((img, index) => (
          <div 
            key={index} 
            className="relative flex-shrink-0 w-full md:w-[40vw] h-[300px] md:h-full rounded-sm overflow-hidden group cursor-pointer"
          >
            <div className="absolute inset-0 bg-secondary/20 mix-blend-multiply z-10 group-hover:bg-transparent transition-colors duration-500" />
            {/* Amber light sweep effect */}
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-accent/20 to-transparent -translate-x-[200%] group-hover:animate-sweep z-20 pointer-events-none" />
            
            <img 
              src={img.src} 
              alt={img.title} 
              className="w-full h-full object-cover scale-105 group-hover:scale-100 transition-transform duration-700 ease-out grayscale group-hover:grayscale-0"
            />
            <div className="absolute bottom-8 left-8 z-30">
              <h4 className="font-heading text-3xl md:text-4xl text-text uppercase drop-shadow-lg">{img.title}</h4>
            </div>
          </div>
        ))}
      </div>

      {/* Internal CSS for the sweep animation */}
      <style dangerouslySetInnerHTML={{__html: `
        @keyframes sweep {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(200%); }
        }
        .animate-sweep {
          animation: sweep 1.5s ease-in-out infinite;
        }
        .text-stroke-accent {
          -webkit-text-stroke: 1px var(--color-accent);
          color: transparent;
        }
      `}} />
    </section>
  );
}
