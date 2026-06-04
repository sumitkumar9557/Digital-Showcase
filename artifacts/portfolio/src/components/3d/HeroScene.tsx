import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import { Float, Sphere, Stars } from '@react-three/drei';
import * as THREE from 'three';

export default function HeroScene() {
  const meshRef = useRef<THREE.Mesh>(null);
  const materialRef = useRef<THREE.MeshStandardMaterial>(null);

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.x = state.clock.elapsedTime * 0.2;
      meshRef.current.rotation.y = state.clock.elapsedTime * 0.3;
    }
    if (materialRef.current) {
      // Pulse emissive intensity
      materialRef.current.emissiveIntensity = 0.5 + Math.sin(state.clock.elapsedTime * 2) * 0.3;
    }
  });

  return (
    <>
      <ambientLight intensity={0.2} />
      <directionalLight position={[10, 10, 5]} intensity={1.5} color="#8B5CF6" />
      <directionalLight position={[-10, -10, -5]} intensity={1} color="#06B6D4" />
      <pointLight position={[0, 5, 0]} intensity={2} color="#EC4899" />
      
      <Stars radius={100} depth={50} count={5000} factor={4} saturation={0} fade speed={1} />
      
      <Float
        speed={2} 
        rotationIntensity={1.5} 
        floatIntensity={2}
      >
        <Sphere ref={meshRef} args={[1.5, 64, 64]} scale={1.2}>
          <meshStandardMaterial 
            ref={materialRef}
            color="#050816"
            emissive="#8B5CF6"
            emissiveIntensity={0.5}
            roughness={0.2}
            metalness={0.8}
            wireframe={true}
          />
        </Sphere>
        
        {/* Core solid sphere */}
        <Sphere args={[1.4, 32, 32]}>
          <meshStandardMaterial 
            color="#000000"
            roughness={0.4}
            metalness={0.9}
          />
        </Sphere>
      </Float>
    </>
  );
}
