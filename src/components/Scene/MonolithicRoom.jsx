import React, { useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { MeshReflectorMaterial, SpotLight, Sparkles } from '@react-three/drei';
import { useStore } from '../../store/useStore';
import * as THREE from 'three';

export function MonolithicRoom() {
  const ambientRef = useRef();
  const dirRef = useRef();
  const reflectorRef = useRef();
  const fogRef = useRef();
  const { scene } = useThree();
  const focusedObject = useStore((s) => s.focusedObject);

  const defaultBg = new THREE.Color('#050505');
  const focusedBg = new THREE.Color('#000001');

  useFrame((state, delta) => {
    const isFocused = !!focusedObject;

    scene.background.lerp(isFocused ? focusedBg : defaultBg, delta * 3);
    if (fogRef.current) {
      fogRef.current.color.copy(scene.background);
    }

    if (ambientRef.current) {
      ambientRef.current.intensity = THREE.MathUtils.lerp(
        ambientRef.current.intensity,
        isFocused ? 0.05 : 0.15, // Soft global base
        delta * 3
      );
    }
    
    if (dirRef.current) {
      dirRef.current.intensity = THREE.MathUtils.lerp(
        dirRef.current.intensity,
        isFocused ? 0.2 : 0.8, // Main directional pop
        delta * 3
      );
    }

    if (reflectorRef.current) {
      reflectorRef.current.mixStrength = THREE.MathUtils.lerp(
        reflectorRef.current.mixStrength,
        isFocused ? 100 : 50,
        delta * 2
      );
    }
  });

  return (
    <group>
      {/* Updated Lighting System per requirements */}
      <ambientLight ref={ambientRef} intensity={0.15} />
      <directionalLight 
        ref={dirRef} 
        position={[5, 10, 5]} 
        intensity={0.8} 
        color="#ffffff" 
        castShadow 
      />
      
      {/* Floor */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -2, 0]} receiveShadow>
        <planeGeometry args={[100, 100]} />
        <MeshReflectorMaterial 
          ref={reflectorRef}
          blur={[400, 100]}
          resolution={1024}
          mixBlur={1}
          mixStrength={50}
          roughness={0.7}
          depthScale={1.5}
          minDepthThreshold={0.4}
          maxDepthThreshold={1.4}
          color="#050510"
          metalness={0.6}
        />
      </mesh>

      {/* Atmospheric Walls to create the Monolithic space */}
      <mesh position={[0, 10, -25]} receiveShadow>
        <boxGeometry args={[100, 30, 2]} />
        <meshStandardMaterial color="#020205" roughness={1} />
      </mesh>
      
      <mesh position={[-25, 10, 0]} rotation={[0, Math.PI / 2, 0]} receiveShadow>
        <boxGeometry args={[100, 30, 2]} />
        <meshStandardMaterial color="#020205" roughness={1} />
      </mesh>
      
      <mesh position={[25, 10, 0]} rotation={[0, -Math.PI / 2, 0]} receiveShadow>
        <boxGeometry args={[100, 30, 2]} />
        <meshStandardMaterial color="#020205" roughness={1} />
      </mesh>

      {/* Top Spotlights per Object with colored tint */}
      {/* Arsenal Spotlight */}
      <SpotLight position={[-4, 8, -4]} target-position={[-4, 0, -4]} angle={0.2} penumbra={0.8} intensity={400} color="#00ffff" castShadow />
      
      {/* Archives Spotlight */}
      <SpotLight position={[4, 8, -4]} target-position={[4, 0, -4]} angle={0.2} penumbra={0.8} intensity={400} color="#ff00ff" castShadow />
      
      {/* Portal Spotlight */}
      <SpotLight position={[0, 8, -10]} target-position={[0, 0, -10]} angle={0.25} penumbra={0.8} intensity={500} color="#ffffff" castShadow />

      {/* Subtle Rim Light to make objects pop */}
      <spotLight position={[0, -2, -15]} target-position={[0, 2, 0]} intensity={100} color="#0044ff" angle={0.5} penumbra={1} />

      {/* Subtle floating particles (Atmosphere) */}
      <Sparkles count={150} scale={20} size={2} speed={0.2} opacity={0.15} color="#ffffff" />
      
      {/* Dense cinematic fog */}
      <fog ref={fogRef} attach="fog" args={['#050505', 8, 22]} />
    </group>
  );
}
