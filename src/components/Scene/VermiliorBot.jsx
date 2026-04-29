import React, { useRef } from 'react';
import { Float, Text } from '@react-three/drei';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { useStore } from '../../store/useStore';
import { portfolioData } from '../../data/portfolioData';

const targetPosition = new THREE.Vector3();
const desiredPosition = new THREE.Vector3();
const throwVelocity = new THREE.Vector3();
const throwDirection = new THREE.Vector3();
const hoopCenter = new THREE.Vector3(...portfolioData.minigames.basketballCourt.hoopCenter);
const scoreCheck = new THREE.Vector3();

export function VermiliorBot({ onHover }) {
  const botRef = useRef();
  const flightTimeRef = useRef(0);
  const lastThrowTokenRef = useRef(0);
  const isThrownRef = useRef(false);
  const scoredRef = useRef(false);
  const playerPosition = useStore((state) => state.playerPosition);
  const playerMoving = useStore((state) => state.playerMoving);
  const basketballActive = useStore((state) => state.basketballActive);
  const basketballThrowToken = useStore((state) => state.basketballThrowToken);
  const addBasketballScore = useStore((state) => state.addBasketballScore);
  const { camera } = useThree();

  useFrame((state, delta) => {
    if (!botRef.current) return;

    if (!basketballActive) {
      isThrownRef.current = false;
      scoredRef.current = false;
      flightTimeRef.current = 0;

      targetPosition.set(playerPosition[0], 1.55, playerPosition[2]);
      desiredPosition.set(
        targetPosition.x + 1.75,
        1.9 + Math.sin(state.clock.elapsedTime * 2.45) * 0.14,
        targetPosition.z + (playerMoving ? 1.95 : 1.55)
      );

      botRef.current.position.lerp(desiredPosition, Math.min(1, delta * 2.8));
      return;
    }

    if (basketballThrowToken !== lastThrowTokenRef.current && !isThrownRef.current) {
      lastThrowTokenRef.current = basketballThrowToken;
      isThrownRef.current = true;
      scoredRef.current = false;
      flightTimeRef.current = 0;
      camera.getWorldDirection(throwDirection);
      throwDirection.y = Math.max(-0.15, throwDirection.y);
      throwDirection.normalize();
      throwVelocity.copy(throwDirection).multiplyScalar(9.2);
      throwVelocity.y += 4.6;
    }

    if (!isThrownRef.current) {
      targetPosition.set(playerPosition[0], 1.05, playerPosition[2]);
      desiredPosition.set(
        targetPosition.x + 0.58,
        1.02 + Math.sin(state.clock.elapsedTime * 2.1) * 0.06,
        targetPosition.z - 0.22
      );
      botRef.current.position.lerp(desiredPosition, Math.min(1, delta * 7));
      return;
    }

    flightTimeRef.current += delta;
    botRef.current.position.x += throwVelocity.x * delta;
    botRef.current.position.y += throwVelocity.y * delta;
    botRef.current.position.z += throwVelocity.z * delta;
    throwVelocity.y -= 8.2 * delta;
    throwVelocity.x *= 0.998;
    throwVelocity.z *= 0.998;

    if (botRef.current.position.y < 0.34) {
      botRef.current.position.y = 0.34;
      if (Math.abs(throwVelocity.y) > 0.8) {
        throwVelocity.y *= -0.44;
        throwVelocity.x *= 0.82;
        throwVelocity.z *= 0.82;
      } else {
        throwVelocity.set(0, 0, 0);
      }
    }

    scoreCheck.copy(botRef.current.position);
    if (!scoredRef.current && scoreCheck.distanceTo(hoopCenter) < 0.62 && throwVelocity.y < 0.1) {
      scoredRef.current = true;
      addBasketballScore();
    }

    if (flightTimeRef.current > 4.6 || (throwVelocity.lengthSq() < 0.08 && botRef.current.position.y <= 0.35)) {
      isThrownRef.current = false;
      scoredRef.current = false;
      flightTimeRef.current = 0;
    }
  });

  return (
    <group ref={botRef} position={[1.75, 1.9, 13.55]}>
      <mesh
        onPointerOver={(event) => {
          event.stopPropagation();
          onHover('vermilior');
          document.body.style.cursor = 'pointer';
        }}
        onPointerOut={(event) => {
          event.stopPropagation();
          onHover(null);
          document.body.style.cursor = 'auto';
        }}
      >
        <sphereGeometry args={[1.2, 18, 18]} />
        <meshBasicMaterial transparent opacity={0} depthWrite={false} />
      </mesh>

      <Float speed={1.8} rotationIntensity={0.35} floatIntensity={0.6}>
        {basketballActive ? (
          <group>
            <mesh castShadow>
              <sphereGeometry args={[0.34, 24, 24]} />
              <meshToonMaterial color="#de7d35" emissive="#de7d35" emissiveIntensity={0.18} />
            </mesh>
            <mesh rotation={[0, 0, Math.PI / 2]}>
              <torusGeometry args={[0.34, 0.018, 8, 32]} />
              <meshToonMaterial color="#2f180f" />
            </mesh>
            <mesh rotation={[Math.PI / 2, 0, 0]}>
              <torusGeometry args={[0.34, 0.018, 8, 32]} />
              <meshToonMaterial color="#2f180f" />
            </mesh>
            <mesh rotation={[0, 0, 0.64]}>
              <torusGeometry args={[0.22, 0.016, 8, 32, Math.PI]} />
              <meshToonMaterial color="#2f180f" />
            </mesh>
            <mesh rotation={[0, Math.PI, -0.64]}>
              <torusGeometry args={[0.22, 0.016, 8, 32, Math.PI]} />
              <meshToonMaterial color="#2f180f" />
            </mesh>
          </group>
        ) : (
          <group>
            <mesh castShadow>
              <sphereGeometry args={[0.34, 24, 24]} />
              <meshStandardMaterial color="#ff7a4f" emissive="#ff5f2f" emissiveIntensity={2.1} roughness={0.16} />
            </mesh>
            <mesh position={[0, 0, 0.24]}>
              <planeGeometry args={[0.32, 0.12]} />
              <meshBasicMaterial color="#28120e" />
            </mesh>
            <mesh position={[-0.08, 0.01, 0.25]}>
              <circleGeometry args={[0.024, 12]} />
              <meshStandardMaterial color="#ffffff" emissive="#ffffff" emissiveIntensity={1.4} />
            </mesh>
            <mesh position={[0.08, 0.01, 0.25]}>
              <circleGeometry args={[0.024, 12]} />
              <meshStandardMaterial color="#ffffff" emissive="#ffffff" emissiveIntensity={1.4} />
            </mesh>
            <mesh position={[0, -0.42, 0]}>
              <coneGeometry args={[0.21, 0.42, 10]} />
              <meshStandardMaterial color="#ffe1d5" emissive="#ffb497" emissiveIntensity={0.6} roughness={0.24} />
            </mesh>
            <mesh position={[0, 0.46, 0]}>
              <octahedronGeometry args={[0.12, 0]} />
              <meshStandardMaterial color="#ffd8b8" emissive="#ffd8b8" emissiveIntensity={1.6} roughness={0.2} />
            </mesh>
          </group>
        )}
      </Float>

      <Text
        position={[0, 0.82, 0]}
        fontSize={0.18}
        color="#fff1e8"
        anchorX="center"
        outlineWidth={0.015}
        outlineColor="#2b140e"
      >
        {basketballActive ? 'Vermilior Ball' : 'Vermilior'}
      </Text>
    </group>
  );
}
