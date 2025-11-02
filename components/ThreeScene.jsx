"use client";
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import { useRef, useMemo } from 'react';
import * as THREE from 'three';

function FloatingTorus({ position = [0, 0, 0], color = '#ffffff', wire = false, speed = 0.2 }) {
  const ref = useRef();
  useFrame((state) => {
    const t = state.clock.getElapsedTime() * speed;
    ref.current.rotation.x = t;
    ref.current.rotation.y = t * 1.2;
  });
  return (
    <mesh ref={ref} position={position}>
      <torusKnotGeometry args={[1, 0.3, 200, 32]} />
      {wire ? (
        <meshBasicMaterial wireframe color={color} opacity={0.2} transparent />
      ) : (
        <meshStandardMaterial color={color} metalness={0.6} roughness={0.2} />
      )}
    </mesh>
  );
}

function Stars() {
  const ref = useRef();
  const { positions } = useMemo(() => {
    const starCount = 3000;
    const positions = new Float32Array(starCount * 3);
    for (let i = 0; i < starCount * 3; i++) {
      positions[i] = (Math.random() - 0.5) * 80;
    }
    return { positions };
  }, []);
  useFrame(() => {
    ref.current.rotation.y += 0.0005;
  });
  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={positions.length / 3}
          array={positions}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial size={0.02} color={new THREE.Color('white')} />
    </points>
  );
}

export function ThreeScene() {
  return (
    <div className="absolute inset-0 -z-10">
      <Canvas camera={{ position: [0, 0, 6], fov: 60 }}>
        <ambientLight intensity={0.6} />
        <directionalLight position={[3, 5, 8]} intensity={1.2} />
        <group position={[0, -0.5, 0]}>
          <FloatingTorus position={[0, 0, 0]} color="#ffffff" />
          <FloatingTorus position={[-2.5, 1.2, -1]} color="#ffffff" wire speed={0.15} />
          <FloatingTorus position={[2.3, -1.3, -2]} color="#ffffff" wire speed={0.25} />
        </group>
        <Stars />
        <OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={0.6} />
      </Canvas>
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(255,255,255,0.08),transparent_60%),radial-gradient(ellipse_at_bottom,rgba(255,255,255,0.06),transparent_60%)]" />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-transparent via-black/10 to-black" />
    </div>
  );
}
