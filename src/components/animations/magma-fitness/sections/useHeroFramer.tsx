import { motion, useAnimation, useScroll, useTransform, Variants } from 'framer-motion';
import { useEffect, useState } from 'react';

const prefersReducedMotion = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const starVariants: Variants = {
  hidden: { scale: 0, opacity: 0 },
  visible: {
    scale: 1,
    opacity: 1,
    transition: { type: 'spring', stiffness: 200, damping: 15, bounce: 0.5 },
  },
};

const wordVariants: Variants = {
  hidden: { opacity: 0, y: 40 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.12, duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] as [number,number,number,number] },
  }),
};

const ctaVariants: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { delay: 0.7, duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] as [number,number,number,number] },
  },
  hover: {
    scale: 1.05,
    boxShadow: '0 0 24px rgba(255, 107, 44, 0.6)',
    transition: { duration: 0.2 },
  },
};

export function HeroAnimations({ children }: { children: React.ReactNode }) {
  const { scrollY } = useScroll();
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768);
    check();
    window.addEventListener('resize', check);
    return () => window.removeEventListener('resize', check);
  }, []);

  const heroY = useTransform(scrollY, [0, 600], isMobile ? [0, 0] : [0, -120]);
  const heroOpacity = useTransform(scrollY, [0, 400], [1, 0]);

  if (prefersReducedMotion) {
    return <>{children}</>;
  }

  return (
    <motion.div style={{ y: heroY, opacity: heroOpacity }}>
      {children}
    </motion.div>
  );
}

export function StarRating() {
  return (
    <motion.div
      variants={starVariants}
      initial="hidden"
      animate="visible"
      className="hero-star-rating"
    >
      {/* 5 filled star icons */}
      {[...Array(5)].map((_, i) => (
        <motion.span
          key={i}
          whileHover={{ scale: 1.2, color: '#FFB347' }}
          transition={{ type: 'spring', stiffness: 300 }}
        >
          ★
        </motion.span>
      ))}
    </motion.div>
  );
}

export function HeadlineWords({ text }: { text: string }) {
  const words = text.split(' ');
  return (
    <span className="headline-wrapper">
      {words.map((word, i) => (
        <motion.span
          key={i}
          className="hero-word"
          variants={wordVariants}
          initial="hidden"
          animate="visible"
          custom={i}
        >
          {word}{' '}
        </motion.span>
      ))}
    </span>
  );
}

export function CTAPrimary({ children }: { children?: React.ReactNode }) {
  return (
    <motion.button
      variants={ctaVariants}
      initial="hidden"
      animate="visible"
      whileHover="hover"
      className="hero-cta-primary"
    >
      {children}
    </motion.button>
  );
}