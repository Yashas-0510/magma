import { useRef, useMemo, useEffect, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';

const PARTICLE_COUNT = 350;
const isMobile = () => typeof window !== 'undefined' && window.innerWidth < 768;
const prefersReducedMotion = () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function CTAParticleField({ speedMult = 1 }: { speedMult?: number }) {
  const meshRef = useRef<THREE.Points>(null);
  const velocities = useRef<Float32Array | null>(null);

  const { positions, sizes, maxLifes } = useMemo(() => {
    const pos = new Float32Array(PARTICLE_COUNT * 3);
    const sizes = new Float32Array(PARTICLE_COUNT);
    const maxLifes = new Float32Array(PARTICLE_COUNT);
    const vel = new Float32Array(PARTICLE_COUNT * 3);

    for (let i = 0; i < PARTICLE_COUNT; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 16;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 10;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 6;
      sizes[i] = Math.random() * 0.2 + 0.08;
      maxLifes[i] = Math.random() * 60 + 40;
      vel[i * 3] = (Math.random() - 0.5) * 0.04;
      vel[i * 3 + 1] = Math.random() * 0.06 + 0.02;
      vel[i * 3 + 2] = (Math.random() - 0.5) * 0.02;
    }
    velocities.current = vel;
    return { positions: pos, sizes, maxLifes };
  }, []);

  const geometry = useMemo(() => {
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geo.setAttribute('size', new THREE.BufferAttribute(sizes, 1));
    return geo;
  }, [positions, sizes]);

  const material = useMemo(() => {
    return new THREE.PointsMaterial({
      color: new THREE.Color('#FF6B2C'),
      size: 0.1,
      transparent: true,
      opacity: 0.85,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
  }, []);

  const lifes = useRef(new Float32Array(PARTICLE_COUNT));

  useFrame((state) => {
    if (!meshRef.current || prefersReducedMotion()) return;
    const positionsAttr = meshRef.current.geometry.attributes.position.array as Float32Array;
    const vel = velocities.current;
    if (!vel) return;
    const time = state.clock.elapsedTime;
    const sm = speedMult;

    for (let i = 0; i < PARTICLE_COUNT; i++) {
      const ix = i * 3;
      const speed = vel[i * 3 + 1];

      positionsAttr[ix + 1] += speed * sm;
      positionsAttr[ix] += Math.sin(time * 0.5 + i) * 0.003 * sm;
      positionsAttr[ix + 2] += Math.cos(time * 0.3 + i) * 0.002 * sm;

      // Reset particles that go too high
      if (positionsAttr[ix + 1] > 8) {
        positionsAttr[ix + 1] = -8;
        positionsAttr[ix] = (Math.random() - 0.5) * 16;
      }
    }
    meshRef.current.geometry.attributes.position.needsUpdate = true;
  });

  return <points ref={meshRef} geometry={geometry} material={material} />;
}

function Scene({ speedMult }: { speedMult: number }) {
  return (
    <>
      <ambientLight intensity={0.1} />
      <pointLight position={[0, 5, 3]} intensity={1.2} color="#FF6B2C" />
      <pointLight position={[-4, 0, 2]} intensity={0.6} color="#FFB347" />
      <CTAParticleField speedMult={speedMult} />
    </>
  );
}

export default function MagmaCTAParticles() {
  const [speedMult, setSpeedMult] = useState(1);

  useEffect(() => {
    if (isMobile() || prefersReducedMotion()) return;

    const handleScroll = () => {
      const section = document.querySelector('.cta_final');
      if (!section) return;
      const rect = section.getBoundingClientRect();
      const progress = Math.max(0, -rect.top) / window.innerHeight;
      setSpeedMult(1 + progress * 4);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  if (isMobile() || prefersReducedMotion()) return null;

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        zIndex: 0,
        pointerEvents: 'none',
      }}
    >
      <Canvas
        camera={{ position: [0, 0, 10], fov: 55 }}
        gl={{ antialias: true, alpha: true }}
        style={{ background: 'transparent' }}
      >
        <Scene speedMult={speedMult} />
      </Canvas>
    </div>
  );
}