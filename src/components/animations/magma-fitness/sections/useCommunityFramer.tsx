import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';

const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const quoteMarkVariants = {
  hidden: { opacity: 0, scale: 0, rotate: -15 },
  visible: {
    opacity: 1,
    scale: 1,
    rotate: 0,
    transition: { type: 'spring', stiffness: 200, damping: 15 },
  },
};

const cardVariants = {
  hidden: (i: number) => ({
    opacity: 0,
    x: i % 2 === 0 ? -80 : 80,
    y: 40,
    rotate: i % 2 === 0 ? -2 : 2,
  }),
  visible: {
    opacity: 1,
    x: 0,
    y: 0,
    rotate: 0,
    transition: { duration: 0.9, ease: [0.25, 0.46, 0.45, 0.94] },
  },
};

const floatAnimation = {
  animate: {
    y: [0, -6, 0],
    transition: { duration: 2.5, ease: 'sineInOut', repeat: Infinity, repeatType: 'loop' },
  },
};

function ReviewCard({ quote, author, index }: { quote: string; author: string; index: number }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-10%' });

  return (
    <motion.div
      ref={ref}
      className="review-card"
      custom={index}
      variants={prefersReducedMotion ? {} : cardVariants}
      initial="hidden"
      animate={isInView ? 'visible' : 'hidden'}
      style={{ position: 'relative' }}
    >
      {/* Animated quote mark */}
      <motion.span
        className="quote-mark"
        aria-hidden
        variants={prefersReducedMotion ? {} : quoteMarkVariants}
        initial="hidden"
        animate={isInView ? 'visible' : 'hidden'}
        style={{
          display: 'block',
          fontSize: '5rem',
          lineHeight: 1,
          color: '#FF6B2C',
          fontFamily: 'Georgia, serif',
          marginBottom: '-2rem',
        }}
      >
        &ldquo;
      </motion.span>

      <motion.p
        className="review-quote-text"
        variants={prefersReducedMotion ? {} : floatAnimation}
        animate={prefersReducedMotion ? {} : 'animate'}
      >
        {quote}
      </motion.p>

      <p className="review-author" style={{ marginTop: '1rem', fontWeight: 600, color: '#FFB347' }}>
        — {author}
      </p>
    </motion.div>
  );
}