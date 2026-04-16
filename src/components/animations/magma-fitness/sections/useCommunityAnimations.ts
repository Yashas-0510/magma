import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export function initCommunityAnimations() {
  if (prefersReducedMotion) {
    gsap.set('.review-card', { opacity: 1, x: 0, y: 0 });
    return;
  }

  // Quote marks animate in before each review
  gsap.utils.toArray('.quote-mark').forEach((mark: any) => {
    gsap.fromTo(
      mark,
      { opacity: 0, scale: 0, rotation: -15 },
      {
        opacity: 1,
        scale: 1,
        rotation: 0,
        duration: 0.5,
        ease: 'back.out(2)',
        scrollTrigger: { trigger: mark, start: 'top 85%' },
      }
    );
  });

  // Review cards alternate left/right
  const reviews = gsap.utils.toArray('.review-card');
  reviews.forEach((card: any, i: number) => {
    const isEven = i % 2 === 0;
    gsap.fromTo(
      card,
      { opacity: 0, x: isEven ? -80 : 80, y: 40, rotation: isEven ? -2 : 2 },
      {
        opacity: 1,
        x: 0,
        y: 0,
        rotation: 0,
        duration: 0.9,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: card,
          start: 'top 85%',
        },
      }
    );
  });

  // Subtle float on quote text (after they enter)
  gsap.utils.toArray('.review-quote-text').forEach((text: any) => {
    gsap.to(text, {
      y: -6,
      duration: 2.5,
      ease: 'sine.inOut',
      yoyo: true,
      repeat: -1,
      scrollTrigger: {
        trigger: text,
        start: 'top 80%',
      },
    });
  });
}