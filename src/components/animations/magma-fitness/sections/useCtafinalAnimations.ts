import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const isMobile = window.innerWidth < 768;

export function initCTAFinalAnimations() {
  if (prefersReducedMotion) {
    gsap.set('.cta-headline', { opacity: 1, filter: 'none' });
    gsap.set('.cta-cta', { opacity: 1, scale: 1 });
    return;
  }

  // Headline heat-wave distortion on entry
  gsap.fromTo(
    '.cta-headline',
    { opacity: 0, filter: 'blur(8px) saturate(2)' },
    {
      opacity: 1,
      filter: 'blur(0px) saturate(1)',
      duration: 1.2,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: '.cta_final',
        start: 'top 70%',
      },
    }
  );

  // Subtext fade
  gsap.fromTo(
    '.cta-subtext',
    { opacity: 0, y: 20 },
    {
      opacity: 1,
      y: 0,
      duration: 0.7,
      delay: 0.3,
      scrollTrigger: { trigger: '.cta_final', start: 'top 70%' },
    }
  );

  // CTA button pulse glow
  const ctaBtn = document.querySelector('.cta-cta-btn');
  if (ctaBtn) {
    gsap.fromTo(
      ctaBtn,
      { opacity: 0, scale: 0.9 },
      {
        opacity: 1,
        scale: 1,
        duration: 0.6,
        delay: 0.6,
        ease: 'back.out(1.5)',
        scrollTrigger: { trigger: '.cta_final', start: 'top 70%' },
      }
    );

    // Continuous pulse glow
    gsap.to(ctaBtn, {
      boxShadow: '0 0 30px rgba(255, 107, 44, 0.7), 0 0 60px rgba(255, 179, 71, 0.3)',
      duration: 1.5,
      ease: 'sine.inOut',
      yoyo: true,
      repeat: -1,
      scrollTrigger: {
        trigger: '.cta_final',
        start: 'top 70%',
      },
    });
  }

  // Pin section and accelerate particles on scroll
  if (!isMobile) {
    ScrollTrigger.create({
      trigger: '.cta_final',
      start: 'top top',
      end: '+=100%',
      pin: true,
      scrub: 1,
      onUpdate: (self) => {
        // Accelerate magma particles as user scrolls deeper
        const particleEl = document.querySelector('.cta-particle-layer');
        if (particleEl) {
          const progress = self.progress;
          particleEl.setAttribute('data-speed-mult', String(1 + progress * 4));
        }
      },
    });
  }

  // Magma burst on entry — particles shoot upward
  const burstTl = gsap.timeline({
    scrollTrigger: { trigger: '.cta_final', start: 'top 80%' },
  });
  burstTl.fromTo(
    '.cta-particle',
    { y: 100, opacity: 0, scale: 0 },
    {
      y: 0,
      opacity: 1,
      scale: 1,
      duration: 0.8,
      stagger: { each: 0.03, from: 'random' },
      ease: 'power2.out',
    }
  );
}