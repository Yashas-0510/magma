import { createLenis } from 'lenis';

export const LENIS_DURATION = 1.2;

export default function LenisProvider({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
