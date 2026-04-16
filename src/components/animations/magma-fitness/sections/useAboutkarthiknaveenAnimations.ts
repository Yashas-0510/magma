import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export function initAboutAnimations() {
  if (prefersReducedMotion) {
    gsap.set('.trainer-portrait', { clipPath: 'none', opacity: 1 });
    gsap.set('.about-text-block', { opacity: 1, x: 0 });
    return;
  }

  // Portrait reveal: clip-path circle expansion from center
  const portraits = document.querySelectorAll('.trainer-portrait');
  portraits.forEach((portrait) => {
    gsap.fromTo(
      portrait,
      { clipPath: 'circle(0% at 50% 50%)', opacity: 0 },
      {
        clipPath: 'circle(100% at 50% 50%)',
        opacity: 1,
        duration: 1.2,
        ease: 'power2.inOut',
        scrollTrigger: {
          trigger: portrait,
          start: 'top 80%',
          end: 'top 40%',
          scrub: false,
        },
      }
    );
  });

  // Warm light flash overlay on reveal
  portraits.forEach((portrait) => {
    const flash = portrait.previousElementSibling;
    if (flash && flash.classList.contains('portrait-flash')) {
      gsap.fromTo(
        flash,
        { opacity: 0.8 },
        {
          opacity: 0,
          duration: 0.6,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: portrait,
            start: 'top 80%',
            end: 'top 60%',
            scrub: false,
          },
        }
      );
    }
  });

  // Text blocks slide up
  gsap.utils.toArray('.about-text-block').forEach((block: any) => {
    gsap.fromTo(
      block,
      { opacity: 0, y: 50 },
      {
        opacity: 1,
        y: 0,
        duration: 0.8,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: block,
          start: 'top 85%',
        },
      }
    );
  });

  // Portrait parallax on scroll
  if (window.innerWidth >= 768) {
    gsap.utils.toArray('.trainer-portrait').forEach((portrait: any) => {
      gsap.to(portrait, {
        y: -60,
        ease: 'none',
        scrollTrigger: {
          trigger: portrait,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true,
        },
      });
    });
  }
}