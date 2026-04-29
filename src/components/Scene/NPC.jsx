import React, { useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import { RigidBody, CuboidCollider } from '@react-three/rapier';
import { Text } from '@react-three/drei';

export function NPC({ position, name, testimonial, color="#445588", range = 5 }) {
  const bodyRef = useRef();
  const [showText, setShowText] = useState(false);

  useFrame((state) => {
    if (bodyRef.current) {
      const time = state.clock.elapsedTime;
      const offset = Math.sin(time) * range;
      bodyRef.current.setTranslation({
        x: position[0] + offset,
        y: position[1],
        z: position[2]
      }, true);
    }
  });

  return (
    <RigidBody ref={bodyRef} type="kinematicPosition" position={position}>
      {/* Interaction Sensor */}
      <CuboidCollider 
        args={[3, 2, 3]} 
        sensor 
        onIntersectionEnter={() => setShowText(true)}
        onIntersectionExit={() => setShowText(false)}
      />
      
      <group position={[0, -0.6, 0]}>
        <mesh castShadow>
          <capsuleGeometry args={[0.3, 0.6]} />
          <meshStandardMaterial color={color} roughness={0.65} />
        </mesh>

        <mesh position={[0, 0.78, 0]} castShadow>
          <sphereGeometry args={[0.26, 20, 20]} />
          <meshStandardMaterial color="#f8e7d2" roughness={0.9} />
        </mesh>

        <mesh position={[0, 1.16, 0]} castShadow>
          <coneGeometry args={[0.3, 0.5, 6]} />
          <meshStandardMaterial color={color} roughness={0.8} />
        </mesh>

        {showText && (
          <group position={[0, 2.2, 0]}>
            <Text
              position={[0, 0.34, 0.12]}
              fontSize={0.12}
              color={color}
              anchorX="center"
              anchorY="middle"
            >
              {name}
            </Text>
            <Text
              position={[0, -0.03, 0.12]}
              fontSize={0.16}
              color="white"
              anchorX="center"
              anchorY="middle"
              maxWidth={3.4}
              textAlign="center"
            >
              {`"${testimonial}"`}
            </Text>
            <mesh position={[0, 0, 0]}>
              <planeGeometry args={[3.7, 1.25]} />
              <meshBasicMaterial color="#05070b" transparent opacity={0.76} />
            </mesh>
            <mesh position={[0, 0, -0.02]}>
              <planeGeometry args={[3.82, 1.37]} />
              <meshBasicMaterial color={color} transparent opacity={0.18} />
            </mesh>
          </group>
        )}
      </group>
    </RigidBody>
  );
}
