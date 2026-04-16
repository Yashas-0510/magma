import { motion, useInView, useAnimation, Variants } from 'framer-motion';
import { useRef, useEffect } from 'react';

const prefersReducedMotion = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const headlineVariants: Variants = {
  hidden: { opacity: 0, filter: 'blur(8px) saturate(2)' },
  visible: {
    opacity: 1,
    filter: 'blur(0px) saturate(1)',
    transition: { duration: 1.2, ease: [0.25, 0.46, 0.45, 0.94] as [number,number,number,number] },
  },
};

const ctaButtonVariants: Variants = {
  hidden: { opacity: 0, scale: 0.9 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { delay: 0.6, duration: 0.6, ease: [0.22, 1, 0.36, 1] as [number,number,number,number] },
  },
};

function CTAButton({ children }: { children?: React.ReactNode }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-15%' });
  const controls = useAnimation();

  useEffect(() => {
    if (!isInView || prefersReducedMotion) return;
    const pulse = async () => {
      await controls.start({
        boxShadow: ['0 0 20px rgba(255,107,44,0.5)', '0 0 40px rgba(255,107,44,0.8)', '0 0 20px rgba(255,107,44,0.5)'],
        transition: { duration: 1.5, ease: 'easeInOut', repeat: Infinity, repeatType: 'loop' as const },
      });
    };
    controls.start('visible').then(pulse);
  }, [isInView, controls]);

  if (prefersReducedMotion) {
    return (
      <div ref={ref} className="cta-cta-btn">
        {children}
      </div>
    );
  }

  return (
    <motion.button
      ref={ref}
      className="cta-cta-btn"
      variants={ctaButtonVariants}
      initial="hidden"
      animate={controls}
      whileHover={{ scale: 1.05, boxShadow: '0 0 40px rgba(255,107,44,0.9)' }}
      whileTap={{ scale: 0.97 }}
    >
      {children}
    </motion.button>
  );
}

function CTASection({ headline, subheadline }: { headline: string; subheadline: string }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-15%' });

  return (
    <section ref={ref} className="cta_final">
      <motion.h2
        className="cta-headline"
        variants={prefersReducedMotion ? {} : headlineVariants}
        initial="hidden"
        animate={isInView ? 'visible' : 'hidden'}
      >
        {headline}
      </motion.h2>

      <motion.p
        className="cta-subtext"
        initial={{ opacity: 0, y: 20 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ delay: 0.3, duration: 0.7 }}
      >
        {subheadline}
      </motion.p>

      <CTAButton />
    </section>
  );
}