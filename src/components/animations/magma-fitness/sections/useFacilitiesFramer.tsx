import { motion, useInView, Variants } from 'framer-motion';
import { useRef } from 'react';

const prefersReducedMotion = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const imageVariants: Variants = {
  hidden: { opacity: 0, scale: 0.95, clipPath: 'inset(0 100% 0 0)' },
  visible: (i: number) => ({
    opacity: 1,
    scale: 1,
    clipPath: 'inset(0 0% 0 0)',
    transition: { delay: i * 0.12, duration: 0.8, ease: [0.22, 1, 0.36, 1] as [number,number,number,number] },
  }),
};

const cardHoverVariants: Variants = {
  initial: { scale: 1, boxShadow: '0 4px 20px rgba(0,0,0,0.3)' },
  hover: {
    scale: 1.03,
    boxShadow: '0 8px 40px rgba(255, 107, 44, 0.25)',
    transition: { duration: 0.3, ease: 'easeOut' as const },
  },
};

function FacilityCard({ src, alt, index }: { src: string; alt: string; index: number }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-10%' });

  if (prefersReducedMotion) {
    return (
      <div ref={ref} className="facility-image-wrapper">
        <img src={src} alt={alt} className="facility-image" />
      </div>
    );
  }

  return (
    <motion.div
      ref={ref}
      className="facility-image-wrapper"
      variants={cardHoverVariants}
      initial="initial"
      whileHover="hover"
    >
      {/* Amber sweep overlay */}
      <div
        className="amber-sweep"
        style={{
          position: 'absolute',
          inset: 0,
          background: 'linear-gradient(90deg, transparent, rgba(255,179,71,0.3), transparent)',
          zIndex: 2,
          pointerEvents: 'none',
        }}
      />
      <motion.img
        src={src}
        alt={alt}
        className="facility-image"
        variants={imageVariants}
        initial="hidden"
        animate={isInView ? 'visible' : 'hidden'}
        custom={index}
        loading="lazy"
      />
    </motion.div>
  );
}

function FacilitySection({ images }: { images: Array<{ src: string; alt: string }> }) {
  return (
    <div className="facilities-gallery" style={{ display: 'flex', gap: '1.5rem', overflowX: 'auto', paddingBottom: '1rem' }}>
      {images.map((img, i) => (
        <FacilityCard key={i} src={img.src} alt={img.alt} index={i} />
      ))}
    </div>
  );
}