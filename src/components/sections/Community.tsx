"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Star } from "lucide-react";

const reviews = [
  {
    name: "Rahul S.",
    date: "1 month ago",
    text: "The best gym in Nagarabhavi, hands down. Karthik and Naveen are professional, the equipment is top tier, and the cleanliness is unmatched. I've never seen a gym owner so dedicated.",
  },
  {
    name: "Sneha M.",
    date: "3 months ago",
    text: "I was looking for a gym with a great atmosphere where I felt comfortable. Magma delivered. The trainers actually pay attention to your form without charging you for personal training.",
  },
  {
    name: "Vikram P.",
    date: "2 weeks ago",
    text: "Spotless facility. You see the owner working out here, cleaning the machines, interacting with everyone. It's rare to find this level of passion. Highly recommended.",
  }
];

export default function Community() {
  const sectionRef = useRef<HTMLElement>(null);
  
  // Parallax the giant number
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"]
  });
  
  const numberY = useTransform(scrollYProgress, [0, 1], ["20%", "-20%"]);

  return (
    <section ref={sectionRef} className="relative py-32 bg-secondary w-full overflow-hidden">
      
      {/* Massive Background Typography */}
      <motion.div 
        style={{ y: numberY }}
        className="absolute top-0 left-0 w-full h-full flex items-center justify-center opacity-5 pointer-events-none z-0 selection:bg-transparent"
      >
        <span className="font-heading text-[30vw] text-text whitespace-nowrap leading-none tracking-tighter">
          318
        </span>
      </motion.div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12">
        
        {/* Header Hook */}
        <div className="flex flex-col items-center text-center mb-24">
          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ type: "spring", bounce: 0.5 }}
            className="flex space-x-2 mb-6"
          >
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="w-10 h-10 md:w-16 md:h-16 text-energy fill-energy drop-shadow-[0_0_15px_rgba(255,179,71,0.6)]" />
            ))}
          </motion.div>
          
          <h2 className="font-heading text-6xl md:text-8xl text-text uppercase leading-[0.85] text-glow mb-4">
            318 Reviews. <br />
            <span className="text-secondary text-stroke-accent">Perfect 5.0 Rating.</span>
          </h2>
          <p className="font-sans text-xl text-text/70 max-w-xl mx-auto">
            Not edited. Not selected. Every single one of these people came back the next day. This is the credibility no competitor can fake.
          </p>
        </div>

        {/* Reviews Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {reviews.map((review, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: idx * 0.15, duration: 0.6 }}
              className="bg-primary p-8 border border-accent/10 hover:border-accent/50 transition-colors rounded-sm flex flex-col relative group"
            >
              {/* Quote Mark Decoration */}
              <div className="absolute top-4 right-4 font-heading text-8xl text-secondary group-hover:text-energy/10 transition-colors leading-none">
                &quot;
              </div>
              
              <div className="flex space-x-1 mb-4 z-10">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 text-accent fill-accent" />
                ))}
              </div>
              
              <p className="font-sans text-text/80 leading-relaxed mb-8 flex-grow z-10">
                {review.text}
              </p>
              
              <div className="flex items-center justify-between mt-auto pt-6 border-t border-secondary z-10">
                <span className="font-tagline text-xl uppercase tracking-wider text-text">{review.name}</span>
                <span className="font-sans text-sm text-text/40">{review.date}</span>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <a href="#" className="inline-block font-tagline text-accent text-2xl uppercase tracking-widest hover:text-energy transition-colors border-b-2 border-accent hover:border-energy pb-1">
            Read all 318 Google Reviews
          </a>
        </div>

      </div>
    </section>
  );
}
