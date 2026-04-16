// MAGMA Fitness — Volt Animation Setup
export const THEME_COLORS = {
  primary: '#0D0D0D',
  accent: '#FF6B2C',
  energy: '#FFB347',
  text: '#FAFAF8',
  secondary: '#141414',
};

export const MOBILE_BREAKPOINT = 768;
export const shouldUseReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
