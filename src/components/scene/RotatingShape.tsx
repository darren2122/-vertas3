"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import type { Mesh } from "three";

/**
 * The thing on screen. Swap the <icosahedronGeometry> below for any other
 * geometry (boxGeometry, torusKnotGeometry, etc.) or replace this whole
 * component with a loaded GLTF model — see the README for how.
 */
export default function RotatingShape() {
  const meshRef = useRef<Mesh>(null);

  // Runs every frame. Keep per-frame logic small.
  useFrame((_, delta) => {
    if (!meshRef.current) return;
    meshRef.current.rotation.x += delta * 0.15;
    meshRef.current.rotation.y += delta * 0.22;
  });

  return (
    <mesh ref={meshRef}>
      <icosahedronGeometry args={[1.4, 0]} />
      <meshStandardMaterial
        color="#22d3ee"
        wireframe
        emissive="#22d3ee"
        emissiveIntensity={0.15}
      />
    </mesh>
  );
}
