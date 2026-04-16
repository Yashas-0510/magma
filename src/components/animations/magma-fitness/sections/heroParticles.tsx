import { useRef, useMemo, useEffect } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Particles } from '@react-three/drei';
import * as THREE from 'three';

const PARTICLE_COUNT = 180;
const isMobile = () => typeof window !== 'undefined' && window.innerWidth < 768;
const prefersReducedMotion = () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function MagmaParticleField() {
  const meshRef = useRef<THREE.Points>(null);
  const { viewport } = useThree();

  const particles = useMemo(() => {
    const pos = new Float32Array(PARTICLE_COUNT * 3);
    const sizes = new Float32Array(PARTICLE_COUNT);
    const speeds = new Float32Array(PARTICLE_COUNT);

    for (let i = 0; i < PARTICLE_COUNT; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 20;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 20;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 10;
      sizes[i] = Math.random() * 0.18 + 0.06;
      speeds[i] = Math.random() * 0.3 + 0.05;
    }
    return { pos, sizes, speeds };
  }, []);

  const geometry = useMemo(() => {
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(particles.pos, 3));
    geo.setAttribute('size', new THREE.BufferAttribute(particles.sizes, 1));
    return geo;
  }, [particles]);

  const material = useMemo(() => {
    return new THREE.PointsMaterial({
      color: new THREE.Color('#FF6B2C'),
      size: 0.12,
      transparent: true,
      opacity: 0.75,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      sizeAttenuation: true,
    });
  }, []);

  useFrame((state) => {
    if (!meshRef.current || prefersReducedMotion()) return;
    const positions = meshRef.current.geometry.attributes.position.array as Float32Array;
    const time = state.clock.elapsedTime;

    for (let i = 0; i < PARTICLE_COUNT; i++) {
      const ix = i * 3;
      const speed = particles.speeds[i];
      positions[ix + 1] += Math.sin(time * speed + i) * 0.003;
      positions[ix] += Math.cos(time * speed * 0.7 + i) * 0.002;

      // Slow upward drift
      positions[ix + 1] += 0.002;

      // Wrap particles that drift too high
      if (positions[ix + 1] > 12) positions[ix + 1] = -12;
      if (positions[ix] > 12) positions[ix] = -12;
      if (positions[ix] < -12) positions[ix] = 12;
    }
    meshRef.current.geometry.attributes.position.needsUpdate = true;
  });

  return <points ref={meshRef} geometry={geometry} material={material} />;
}

function Scene() {
  return (
    <>
      <ambientLight intensity={0.15} />
      <pointLight position={[0, 0, 5]} intensity={0.8} color="#FF6B2C" />
      <pointLight position={[-5, -3, 3]} intensity={0.4} color="#FFB347" />
      <MagmaParticleField />
    </>
  );
}

export default function MagmaHeroParticles() {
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
        camera={{ position: [0, 0, 8], fov: 60 }}
        gl={{ antialias: true, alpha: true }}
        style={{ background: 'transparent' }}
      >
        <Scene />
      </Canvas>
    </div>
  );
}