"use client";

import { useRef, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { Environment } from "@react-three/drei";

function Particles({ count = 200 }) {
  const mesh = useRef<THREE.InstancedMesh>(null);
  
  const particles = useMemo(() => {
    const temp = [];
    for (let i = 0; i < count; i++) {
      const time = Math.random() * 100;
      const speed = 0.01 + Math.random() / 200;
      const x = Math.random() * 20 - 10;
      const y = Math.random() * 20 - 10;
      const z = Math.random() * 20 - 10;
      temp.push({ time, speed, x, y, z });
    }
    return temp;
  }, [count]);

  const dummy = useMemo(() => new THREE.Object3D(), []);

  useFrame(() => {
    if (!mesh.current) return;
    
    particles.forEach((particle, i) => {
      let { time } = particle;
      const { speed, x, y, z } = particle;
      
      // Update time
      time = particle.time += speed / 2;
      
      // Calculate new positions - drift upwards slowly
      const newY = y + (time * 0.5) % 20; 
      // Re-loop when out of bounds
      const finalY = newY > 10 ? -10 + (newY % 10) : newY;
      
      dummy.position.set(
        x + Math.sin(time * 0.5) * 2,
        finalY,
        z + Math.cos(time * 0.5) * 2
      );
      
      const scaleFactor = (Math.sin(time) + 1.2) * 0.3;
      dummy.scale.set(scaleFactor, scaleFactor, scaleFactor);
      
      dummy.updateMatrix();
      mesh.current!.setMatrixAt(i, dummy.matrix);
    });
    
    mesh.current.instanceMatrix.needsUpdate = true;
  });

  return (
    <instancedMesh ref={mesh} args={[undefined, undefined, count]} position={[0, 0, 0]}>
      <sphereGeometry args={[0.2, 32, 32]} />
      <meshStandardMaterial 
        color="#FF6B2C" 
        emissive="#FFB347"
        emissiveIntensity={2}
        roughness={0.2}
        metalness={0.8}
        toneMapped={false}
      />
    </instancedMesh>
  );
}

export default function MagmaScene() {
  return (
    <div className="absolute inset-0 z-0 pointer-events-none hidden md:block opacity-60">
      <Canvas camera={{ position: [0, 0, 10], fov: 60 }} gl={{ alpha: true, antialias: true }}>
        <ambientLight intensity={0.2} />
        <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} intensity={1} color="#FF6B2C" />
        <Particles count={70} />
        <Environment preset="city" />
      </Canvas>
      {/* Fallback glow for mobile / low performance or adding to webgl*/}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-accent/10 via-primary to-primary mix-blend-screen pointer-events-none"></div>
    </div>
  );
}
