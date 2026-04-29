import React, { useMemo, useRef } from 'react';
import { Float, Text } from '@react-three/drei';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

const emberColor = new THREE.Color('#ff8a3d');
const cyanColor = new THREE.Color('#79ecff');

export function Portal({ activating = false }) {
  const outerRingRef = useRef();
  const middleRingRef = useRef();
  const sigilRef = useRef();
  const auraRef = useRef();
  const runwayRef = useRef();
  const coreRef = useRef();
  const whiteCoreRef = useRef();
  const streakRefs = useRef([]);
  const moteRefs = useRef([]);

  const streakLayout = useMemo(
    () => Array.from({ length: 14 }, (_, index) => ({
      angle: (index / 14) * Math.PI * 2,
      phase: index * 0.39,
      radius: 1.36 + (index % 3) * 0.12,
      width: 0.1 + (index % 2) * 0.02,
      length: 0.72 + (index % 4) * 0.08,
    })),
    []
  );

  const moteLayout = useMemo(
    () => Array.from({ length: 20 }, (_, index) => ({
      angle: (index / 20) * Math.PI * 2,
      phase: index * 0.34,
      radius: 1.74 + (index % 4) * 0.08,
    })),
    []
  );

  useFrame((state, delta) => {
    const time = state.clock.elapsedTime;
    const charge = activating ? 1.85 : 1;
    const corePulse = 1 + Math.sin(time * (1.45 * charge)) * (activating ? 0.09 : 0.05);
    const auraPulse = 1 + Math.cos(time * (1.1 * charge) + 0.8) * (activating ? 0.08 : 0.04);

    if (outerRingRef.current) {
      outerRingRef.current.rotation.z -= delta * 0.12 * charge;
      outerRingRef.current.scale.setScalar(activating ? 1.04 : 1);
    }
    if (middleRingRef.current) {
      middleRingRef.current.rotation.z += delta * 0.2 * charge;
      middleRingRef.current.scale.setScalar(activating ? 1.06 : 1);
    }
    if (sigilRef.current) {
      sigilRef.current.rotation.z -= delta * 0.16 * charge;
      sigilRef.current.scale.setScalar((activating ? 1.08 : 1) + Math.sin(time * 1.2 * charge) * 0.015);
    }
    if (coreRef.current?.material) {
      coreRef.current.material.emissiveIntensity = (activating ? 3.8 : 2.2) * corePulse;
      coreRef.current.scale.setScalar((activating ? 1.14 : 1.02) * auraPulse);
    }
    if (whiteCoreRef.current?.material) {
      whiteCoreRef.current.material.opacity = (activating ? 0.98 : 0.92) + Math.sin(time * 1.8 * charge) * 0.04;
      whiteCoreRef.current.scale.setScalar((activating ? 1.16 : 1) + Math.cos(time * 1.5 * charge) * 0.02);
    }
    if (auraRef.current?.material) {
      auraRef.current.material.opacity = (activating ? 0.42 : 0.22) + Math.sin(time * 0.9 * charge) * 0.03;
      auraRef.current.scale.x = (activating ? 1.18 : 1.03) + Math.sin(time * 0.7 * charge) * 0.025;
      auraRef.current.scale.y = (activating ? 1.24 : 1.05) + Math.cos(time * 0.85 * charge) * 0.025;
    }
    if (runwayRef.current?.material) {
      runwayRef.current.material.opacity = (activating ? 0.28 : 0.14) + Math.sin(time * 1.15 * charge) * 0.02;
    }

    for (let index = 0; index < streakLayout.length; index += 1) {
      const streak = streakRefs.current[index];
      const config = streakLayout[index];
      if (!streak || !config) continue;

      const radius = config.radius + Math.sin(time * 0.85 * charge + config.phase) * (activating ? 0.16 : 0.08);
      streak.position.x = Math.cos(config.angle + time * 0.14 * charge) * radius;
      streak.position.y = Math.sin(config.angle * 2 + time * 0.6 * charge + config.phase) * (activating ? 0.18 : 0.1);
      streak.position.z = -0.12 + Math.cos(time * 0.7 * charge + config.phase) * (activating ? 0.11 : 0.06);
      streak.rotation.z = config.angle + Math.PI / 2 + Math.sin(time * 0.45 * charge + config.phase) * 0.08;
      streak.scale.y = (activating ? 1.22 : 1) + Math.sin(time * 0.95 * charge + config.phase) * 0.08;
    }

    for (let index = 0; index < moteLayout.length; index += 1) {
      const mote = moteRefs.current[index];
      const config = moteLayout[index];
      if (!mote) continue;

      const angle = config.angle + time * 0.18 * charge + config.phase;
      mote.position.x = Math.cos(angle) * config.radius;
      mote.position.y = Math.sin(time * 0.6 * charge + config.phase) * (activating ? 0.32 : 0.18);
      mote.position.z = Math.sin(angle) * (activating ? 0.34 : 0.22) - 0.18;
      mote.material.opacity = (activating ? 0.56 : 0.32) + Math.sin(time * 1.3 * charge + config.phase) * 0.06;
    }
  });

  return (
    <group position={[0, 0.65, 0]}>
      <mesh ref={auraRef} position={[0, 0, -1.05]}>
        <planeGeometry args={[9.2, 9.2]} />
        <meshBasicMaterial
          color="#187cff"
          transparent
          opacity={0.22}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </mesh>

      <group ref={outerRingRef}>
        <mesh castShadow receiveShadow>
          <torusGeometry args={[2.2, 0.16, 20, 120]} />
          <meshStandardMaterial color="#10141d" roughness={0.22} metalness={0.96} />
        </mesh>
        <mesh position={[0, 0, 0.08]}>
          <torusGeometry args={[2.04, 0.025, 10, 100]} />
          <meshBasicMaterial color="#87e9ff" transparent opacity={0.84} blending={THREE.AdditiveBlending} depthWrite={false} />
        </mesh>
      </group>

      <group ref={middleRingRef} position={[0, 0, 0.05]}>
        <mesh>
          <torusGeometry args={[1.58, 0.06, 12, 90]} />
          <meshStandardMaterial color="#ff9f58" emissive="#ff7a30" emissiveIntensity={1.2} roughness={0.1} metalness={0.9} />
        </mesh>
        <mesh ref={sigilRef}>
          <torusGeometry args={[1.16, 0.018, 8, 72]} />
          <meshBasicMaterial color="#bdf6ff" transparent opacity={0.95} blending={THREE.AdditiveBlending} depthWrite={false} />
        </mesh>
      </group>

      {streakLayout.map((config, index) => (
        <mesh
          key={`streak-${index}`}
          ref={(element) => {
            streakRefs.current[index] = element;
          }}
          position={[Math.cos(config.angle) * config.radius, 0, -0.12]}
          rotation={[0, 0, config.angle + Math.PI / 2]}
        >
          <planeGeometry args={[config.width, config.length]} />
          <meshBasicMaterial color="#ffc18b" transparent opacity={0.6} blending={THREE.AdditiveBlending} depthWrite={false} />
        </mesh>
      ))}

      <mesh ref={coreRef} position={[0, 0, -0.24]}>
        <circleGeometry args={[0.96, 64]} />
        <meshStandardMaterial color="#fff1e6" emissive={emberColor} emissiveIntensity={2.2} transparent opacity={0.95} />
      </mesh>

      <mesh position={[0, 0, -0.2]}>
        <ringGeometry args={[0.42, 0.62, 48]} />
        <meshBasicMaterial color="#ffe1bf" transparent opacity={0.78} blending={THREE.AdditiveBlending} depthWrite={false} />
      </mesh>

      <mesh ref={whiteCoreRef} position={[0, 0, -0.08]}>
        <circleGeometry args={[0.34, 40]} />
        <meshBasicMaterial color="#ffffff" transparent opacity={0.94} blending={THREE.AdditiveBlending} depthWrite={false} />
      </mesh>

      {moteLayout.map((config, index) => (
        <mesh
          key={`mote-${index}`}
          ref={(element) => {
            moteRefs.current[index] = element;
          }}
          position={[Math.cos(config.angle) * config.radius, 0, -0.18]}
        >
          <sphereGeometry args={[0.032, 8, 8]} />
          <meshBasicMaterial color={cyanColor} transparent opacity={0.32} blending={THREE.AdditiveBlending} depthWrite={false} />
        </mesh>
      ))}

      <Float speed={0.75} rotationIntensity={0.04} floatIntensity={0.12}>
        <group position={[0, -0.02, 0.35]}>
          <Text
            position={[0, 0, 0]}
            fontSize={0.26}
            color="#fffaf4"
            anchorX="center"
            anchorY="middle"
            outlineWidth={0.012}
            outlineColor="#3b1207"
          >
            ENTER
          </Text>
          <Text
            position={[0, -0.4, 0]}
            fontSize={0.085}
            color="#9eeeff"
            anchorX="center"
            anchorY="middle"
          >
            CORE RESONANCE STABLE
          </Text>
        </group>
      </Float>

      <mesh ref={runwayRef} rotation={[-Math.PI / 2, 0, 0]} position={[0, -2.64, 4.15]}>
        <planeGeometry args={[2.1, 8.4]} />
        <meshBasicMaterial
          color="#ffb14d"
          transparent
          opacity={0.14}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </mesh>
    </group>
  );
}
