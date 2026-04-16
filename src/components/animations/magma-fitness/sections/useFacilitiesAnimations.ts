import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const isMobile = window.innerWidth < 768;

export function initFacilitiesAnimations() {
  if (prefersReducedMotion) {
    gsap.set('.facility-image', { opacity: 1, x: 0, clipPath: 'none' });
    return;
  }

  // Amber light sweep reveal for each image
  const images = gsap.utils.toArray('.facility-image');
  images.forEach((img: any, i: number) => {
    // Light sweep overlay element must exist inside the image wrapper
    const wrapper = img.closest('.facility-image-wrapper');
    const sweep = wrapper?.querySelector('.amber-sweep');

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: img,
        start: 'top 85%',
      },
    });

    tl.fromTo(img, { clipPath: 'inset(0 100% 0 0)' }, { clipPath: 'inset(0 0% 0 0)', duration: 0.9, ease: 'power2.inOut' })
      .fromTo(sweep, { x: '-100%' }, { x: '100%', duration: 0.7, ease: 'power2.inOut' }, 0.1);
  });

  // Horizontal scroll gallery on desktop
  if (!isMobile) {
    const gallery = document.querySelector('.facilities-gallery');
    if (gallery) {
      const galleryWidth = (gallery as HTMLElement).scrollWidth;
      const viewportWidth = window.innerWidth;
      const travelDistance = galleryWidth - viewportWidth + 160; // 160 = section padding

      gsap.to(gallery, {
        x: -travelDistance,
        ease: 'none',
        scrollTrigger: {
          trigger: '.facilities',
          start: 'top top',
          end: `+=${travelDistance}`,
          scrub: 1,
          pin: true,
          anticipatePin: 1,
        },
      });

      // Parallax on each image within the horizontal scroll
      gsap.utils.toArray('.facility-image').forEach((img: any) => {
        gsap.fromTo(
          img,
          { scale: 1.1 },
          {
            scale: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: '.facilities',
              start: 'top top',
              end: `+=${travelDistance}`,
              scrub: true,
            },
          }
        );
      });
    }
  }
}