import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const isMobile = window.innerWidth < 768;

export function initHeroAnimations() {
  if (prefersReducedMotion) {
    gsap.set('.hero-star-rating', { opacity: 1, scale: 1 });
    gsap.set('.hero-word', { opacity: 1, y: 0 });
    gsap.set('.hero-cta', { opacity: 1, y: 0 });
    return;
  }

  const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

  // Star rating: scale from 0 with bounce
  tl.fromTo('.hero-star-rating',
    { scale: 0, opacity: 0 },
    { scale: 1, opacity: 1, duration: 0.8, ease: 'back.out(1.7)' }
  );

  // Headline words stagger in
  tl.fromTo('.hero-word',
    { opacity: 0, y: 40 },
    { opacity: 1, y: 0, duration: 0.5, stagger: 0.12 },
    '-=0.3'
  );

  // Subtext fades
  tl.fromTo('.hero-sub',
    { opacity: 0, y: 20 },
    { opacity: 1, y: 0, duration: 0.5 },
    '-=0.2'
  );

  // CTA slides up last
  tl.fromTo('.hero-cta',
    { opacity: 0, y: 30 },
    { opacity: 1, y: 0, duration: 0.5, stagger: 0.15 },
    '-=0.1'
  );

  // Scroll: parallax on hero content
  if (!isMobile) {
    gsap.to('.hero-bg-layer', {
      y: '30%',
      ease: 'none',
      scrollTrigger: {
        trigger: '.hero',
        start: 'top top',
        end: 'bottom top',
        scrub: true,
      },
    });

    // Hero text parallaxes upward faster
    gsap.to('.hero-content', {
      y: '-20%',
      opacity: 0,
      ease: 'none',
      scrollTrigger: {
        trigger: '.hero',
        start: 'top top',
        end: '60% top',
        scrub: true,
      },
    });
  }

  // Exit: hero darkens as next section enters
  gsap.to('.hero-overlay', {
    opacity: 0.85,
    scrollTrigger: {
      trigger: '.about_karthik_naveen',
      start: 'top bottom',
      end: 'top top',
      scrub: true,
    },
  });
}