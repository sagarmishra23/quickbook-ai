import React, { useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import { playHoverSound, playEngageSound } from '../AudioController';
import { Text, Float } from '@react-three/drei';
import { useStore } from '../../store/useStore';
import * as THREE from 'three';

export function SpatialObject({ id, position, color, children, title, details }) {
  const meshGroupRef = useRef();
  const textRef = useRef();
  const [hovered, setHovered] = useState(false);
  
  const setFocusedObject = useStore((s) => s.setFocusedObject);
  const isFocused = useStore((s) => s.focusedObject === id);

  useFrame((state, delta) => {
    if (meshGroupRef.current) {
      // Scale by 15% (1.15) for presence weight
      const targetScale = hovered || isFocused ? 1.15 : 1.0;
      meshGroupRef.current.scale.setScalar(
        THREE.MathUtils.lerp(meshGroupRef.current.scale.x, targetScale, delta * 6)
      );

      meshGroupRef.current.rotation.y += delta * (isFocused ? 0.05 : 0.15);

      // We no longer blindly modify the single mesh material because we have complex nested children
      // The complex symbols hold their own materials, but they naturally receive the intense new top-spotlighting!
    }

    if (textRef.current) {
      // Brighter opacity when focused
      const targetOpacity = isFocused ? 0.9 : 0.0;
      textRef.current.fillOpacity = THREE.MathUtils.lerp(
        textRef.current.fillOpacity,
        targetOpacity,
        delta * 5
      );

      // Closer text drift natively tied to object
      const baseHeight = isFocused ? 1.4 : 0.5; // Moved down from 2.2 to 1.4
      const wave = Math.sin(state.clock.elapsedTime * 2) * 0.03;
      textRef.current.position.y = THREE.MathUtils.lerp(
        textRef.current.position.y,
        baseHeight + wave,
        delta * (isFocused ? 3 : 6) 
      );
    }
  });

  return (
    <group position={position}>
      <mesh 
        visible={false} 
        position={[0, 0, 0]}
        onPointerOver={(e) => { 
          e.stopPropagation(); 
          if (!hovered) playHoverSound();
          setHovered(true); 
          document.body.style.cursor = 'pointer'; 
        }}
        onPointerOut={(e) => { e.stopPropagation(); setHovered(false); document.body.style.cursor = 'auto'; }}
        onClick={(e) => {
          e.stopPropagation();
          playEngageSound();
          setFocusedObject(isFocused ? null : id);
        }}
      >
        <sphereGeometry args={[2.5]} />
      </mesh>

      <Float speed={1.5} rotationIntensity={0.2} floatIntensity={1} floatingRange={[-0.1, 0.1]}>
        <group ref={meshGroupRef}>
          {children}
        </group>
      </Float>

      <Text
        ref={textRef}
        position={[0, 0.5, 0.5]} // Pushed slightly forward (Z) so it rests closer
        fontSize={0.22}
        color="#ffffff"
        maxWidth={3}
        textAlign="center"
        anchorX="center"
        anchorY="bottom"
        fillOpacity={0}
      >
        {details}
      </Text>

      <Text
        position={[0, -2.0, 0]}
        rotation={[-Math.PI / 2, 0, 0]}
        fontSize={0.3}
        color={color}
        fillOpacity={0.6}
        letterSpacing={0.2}
      >
        {title}
      </Text>
    </group>
  );
}
