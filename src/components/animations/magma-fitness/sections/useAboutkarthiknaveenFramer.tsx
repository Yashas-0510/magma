import { motion, useInView, Variants } from 'framer-motion';
import { useRef } from 'react';

const prefersReducedMotion = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const portraitVariants: Variants = {
  hidden: { clipPath: 'circle(0% at 50% 50%)', opacity: 0 },
  visible: {
    clipPath: 'circle(100% at 50% 50%)',
    opacity: 1,
    transition: { duration: 1.2, ease: [0.22, 1, 0.36, 1] as [number,number,number,number] },
  },
};

const textVariants: Variants = {
  hidden: { opacity: 0, y: 50 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] as [number,number,number,number] },
  },
};

const flashVariants = {
  visible: { opacity: 0, transition: { duration: 0.5, ease: 'easeOut' } },
};

function TrainerPortrait({ src, alt, flashSrc }: { src: string; alt: string; flashSrc?: string }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-15%' });

  if (prefersReducedMotion) {
    return <img src={src} alt={alt} className="trainer-portrait" />;
  }

  return (
    <div ref={ref} style={{ position: 'relative', overflow: 'hidden' }}>
      {/* Warm light flash overlay */}
      {flashSrc && isInView && (
        <motion.img
          src={flashSrc}
          alt=""
          aria-hidden
          className="portrait-flash"
          initial={{ opacity: 0.7 }}
          animate={{ opacity: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', zIndex: 2, mixBlendMode: 'overlay' }}
        />
      )}
      <motion.img
        src={src}
        alt={alt}
        className="trainer-portrait"
        variants={portraitVariants}
        initial="hidden"
        animate={isInView ? 'visible' : 'hidden'}
        style={{ width: '100%', height: '100%', objectFit: 'cover' }}
      />
    </div>
  );
}

function AboutTextBlock({ children, preheader, headline, subheadline }: { children?: React.ReactNode; preheader: string; headline: string; subheadline: string }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-10%' });

  if (prefersReducedMotion) {
    return (
      <div ref={ref} className="about-text-block">
        <p className="preheader">{preheader}</p>
        <h2>{headline}</h2>
        <p>{subheadline}</p>
        {children}
      </div>
    );
  }

  return (
    <motion.div
      ref={ref}
      className="about-text-block"
      variants={textVariants}
      initial="hidden"
      animate={isInView ? 'visible' : 'hidden'}
    >
      <p className="preheader">{preheader}</p>
      <h2>{headline}</h2>
      <p>{subheadline}</p>
      {children}
    </motion.div>
  );
}