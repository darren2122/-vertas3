"use client";

import { Canvas } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import RotatingShape from "./scene/RotatingShape";

/**
 * The whole 3D viewport. This is the file to extend:
 *  - Add more meshes/components as siblings of <RotatingShape />
 *  - Add postprocessing via @react-three/postprocessing
 *  - Load models with useGLTF from @react-three/drei
 *  - Swap OrbitControls for ScrollControls, PointerLockControls, etc.
 */
export default function Scene() {
  return (
    <Canvas
      camera={{ position: [0, 0, 5], fov: 50 }}
      dpr={[1, 2]}
      gl={{ antialias: true }}
    >
      <color attach="background" args={["#0a0a0a"]} />
      <ambientLight intensity={0.4} />
      <directionalLight position={[3, 4, 2]} intensity={1.2} />

      <RotatingShape />

      <OrbitControls
        enablePan={false}
        enableZoom={true}
        autoRotate={false}
        minDistance={3}
        maxDistance={9}
      />
    </Canvas>
  );
}
