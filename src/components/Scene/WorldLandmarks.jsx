import React, { useRef } from 'react';
import { Float } from '@react-three/drei';
import { useFrame } from '@react-three/fiber';
import { portfolioData } from '../../data/portfolioData';

const treeLayout = [
  { position: [-18, 0, -4], scale: 1.35 },
  { position: [-21, 0, -11], scale: 1.05 },
  { position: [-15, 0, -17], scale: 1.2 },
  { position: [19, 0, -4], scale: 1.25 },
  { position: [22, 0, -14], scale: 1.1 },
  { position: [15, 0, -22], scale: 1.35 },
  { position: [6, 0, -33], scale: 1.55 },
  { position: [-6, 0, -32], scale: 1.25 },
];

const stoneLayout = [
  { position: [0, 0.06, 8], rotation: 0.06, scale: 1.2 },
  { position: [0.8, 0.06, 2], rotation: -0.18, scale: 0.95 },
  { position: [-0.6, 0.06, -4], rotation: 0.18, scale: 1.05 },
  { position: [1.1, 0.06, -10], rotation: -0.24, scale: 1.1 },
  { position: [-1, 0.06, -16], rotation: 0.12, scale: 1.25 },
  { position: [0.7, 0.06, -22], rotation: -0.1, scale: 1.05 },
  { position: [0, 0.06, -28], rotation: 0.04, scale: 1.45 },
];

const lanternLayout = [
  { position: [-8, 1.2, -7], color: '#ffd48b' },
  { position: [-2, 1.4, -12], color: '#d489ff' },
  { position: [7, 1.2, -10], color: '#7fe2ff' },
  { position: [4, 1.1, -24], color: '#ffcf76' },
];

const cloudLayout = [
  { position: [-18, 17, -30], scale: [6, 2.4, 2.8] },
  { position: [-2, 15, -36], scale: [8, 3, 3] },
  { position: [16, 18, -28], scale: [7, 2.6, 2.8] },
];

const flowerLayout = [
  { position: [-6.5, 0.04, 4], color: '#ffb5d8', scale: 1.1 },
  { position: [-9, 0.04, -5], color: '#ffd66e', scale: 0.9 },
  { position: [6.5, 0.04, -6], color: '#8be0ff', scale: 1.1 },
  { position: [10, 0.04, -18], color: '#d8a6ff', scale: 1 },
  { position: [0, 0.04, -24], color: '#ffcb8c', scale: 1.15 },
  { position: [-14, 0.04, -10], color: '#f9a3d8', scale: 1.2 },
  { position: [14, 0.04, -12], color: '#9ce6ff', scale: 1.15 },
  { position: [-2, 0.04, -30], color: '#ffe18d', scale: 1.18 },
];

const ambientMoteLayout = [
  { position: [-14, 2.6, -6], scale: 0.08, drift: 0.06, phase: 0.2, color: '#fff0d8' },
  { position: [-10, 3.1, -14], scale: 0.06, drift: 0.05, phase: 0.7, color: '#f4e4ff' },
  { position: [-5, 4.4, -10], scale: 0.05, drift: 0.05, phase: 1.2, color: '#fff8e2' },
  { position: [0, 3.6, -18], scale: 0.07, drift: 0.04, phase: 1.8, color: '#e9f8ff' },
  { position: [4, 2.9, -7], scale: 0.05, drift: 0.05, phase: 2.1, color: '#fff0d8' },
  { position: [9, 4.2, -12], scale: 0.06, drift: 0.04, phase: 2.8, color: '#ffe7cf' },
  { position: [13, 3.4, -20], scale: 0.07, drift: 0.05, phase: 3.2, color: '#e6f6ff' },
  { position: [-2, 5.1, -28], scale: 0.06, drift: 0.04, phase: 3.8, color: '#fff6df' },
  { position: [6, 4.7, -30], scale: 0.05, drift: 0.03, phase: 4.1, color: '#f2ebff' },
  { position: [-16, 4.9, -24], scale: 0.06, drift: 0.04, phase: 4.7, color: '#fff0d8' },
  { position: [17, 2.8, -8], scale: 0.07, drift: 0.05, phase: 5.2, color: '#e7fbff' },
  { position: [2, 6, -36], scale: 0.08, drift: 0.03, phase: 5.8, color: '#fffbe7' },
];

function RuneLantern({ position, color }) {
  return (
    <Float speed={1.2} rotationIntensity={0.2} floatIntensity={0.4}>
      <group position={position}>
        <mesh castShadow>
          <octahedronGeometry args={[0.3, 0]} />
          <meshToonMaterial color={color} emissive={color} emissiveIntensity={2.2} />
        </mesh>
        <mesh position={[0, -0.65, 0]}>
          <cylinderGeometry args={[0.03, 0.03, 1.2, 8]} />
          <meshToonMaterial color="#4b3729" />
        </mesh>
      </group>
    </Float>
  );
}

function PineTree({ position, scale = 1 }) {
  const swayRef = useRef();
  const swaySeed = (position[0] * 0.17) + (position[2] * 0.11);

  useFrame((state) => {
    if (!swayRef.current) return;
    const time = state.clock.elapsedTime;
    swayRef.current.rotation.z = Math.sin(time * 0.32 + swaySeed) * 0.028;
    swayRef.current.rotation.x = Math.cos(time * 0.24 + swaySeed * 1.7) * 0.012;
  });

  return (
    <group ref={swayRef} position={position} scale={scale}>
      <mesh castShadow position={[0, 1.05, 0]}>
        <cylinderGeometry args={[0.18, 0.26, 2.1, 8]} />
        <meshToonMaterial color="#5a3a22" />
      </mesh>
      <mesh castShadow position={[0, 2.2, 0]}>
        <coneGeometry args={[1.2, 2.6, 8]} />
        <meshToonMaterial color="#1e5a32" />
      </mesh>
      <mesh castShadow position={[0, 3.25, 0]}>
        <coneGeometry args={[0.9, 2.1, 8]} />
        <meshToonMaterial color="#2a7140" />
      </mesh>
    </group>
  );
}

function FlowerPatch({ position, color, scale = 1 }) {
  return (
    <group position={position} scale={scale}>
      <mesh position={[0, 0.08, 0]}>
        <sphereGeometry args={[0.18, 10, 10]} />
        <meshToonMaterial color={color} emissive={color} emissiveIntensity={0.24} />
      </mesh>
      <mesh position={[0.16, 0.05, 0.12]}>
        <sphereGeometry args={[0.12, 10, 10]} />
        <meshToonMaterial color={color} emissive={color} emissiveIntensity={0.18} />
      </mesh>
      <mesh position={[-0.14, 0.05, 0.04]}>
        <sphereGeometry args={[0.11, 10, 10]} />
        <meshToonMaterial color={color} emissive={color} emissiveIntensity={0.18} />
      </mesh>
    </group>
  );
}

function StonePath() {
  return stoneLayout.map((stone, index) => (
    <mesh
      key={`${stone.position[2]}-${index}`}
      position={stone.position}
      rotation={[0, stone.rotation, 0]}
      scale={stone.scale}
      receiveShadow
    >
      <cylinderGeometry args={[0.9, 1, 0.12, 6]} />
      <meshToonMaterial color="#87909f" />
    </mesh>
  ));
}

function CloudBank({ position, scale }) {
  const cloudRef = useRef();
  const baseX = position[0];
  const baseY = position[1];
  const baseZ = position[2];
  const seed = (baseX * 0.09) + (baseZ * 0.03);

  useFrame((state) => {
    if (!cloudRef.current) return;
    const time = state.clock.elapsedTime;
    const loopOffset = ((time * 0.49) + seed * 3.7) % 58;
    cloudRef.current.position.x = baseX - 29 + loopOffset;
    cloudRef.current.position.y = baseY + Math.sin(time * 0.11 + seed) * 0.22;
    cloudRef.current.rotation.z = Math.sin(time * 0.08 + seed * 0.8) * 0.01;
  });

  return (
    <group ref={cloudRef} position={position} scale={scale}>
      <mesh>
        <sphereGeometry args={[1, 16, 16]} />
        <meshToonMaterial color="#ffffff" transparent opacity={0.96} />
      </mesh>
      <mesh position={[-0.9, -0.1, 0.1]}>
        <sphereGeometry args={[0.72, 16, 16]} />
        <meshToonMaterial color="#f4fbff" transparent opacity={0.94} />
      </mesh>
      <mesh position={[0.95, -0.12, 0.05]}>
        <sphereGeometry args={[0.78, 16, 16]} />
        <meshToonMaterial color="#f4fbff" transparent opacity={0.94} />
      </mesh>
    </group>
  );
}

function AmbientMotes() {
  const moteRefs = useRef([]);

  useFrame((state) => {
    const time = state.clock.elapsedTime;
    for (let index = 0; index < ambientMoteLayout.length; index += 1) {
      const mote = moteRefs.current[index];
      const config = ambientMoteLayout[index];
      if (!mote || !config) continue;

      mote.position.x = config.position[0] + Math.sin(time * config.drift + config.phase) * 0.42;
      mote.position.y = config.position[1] + Math.sin(time * (config.drift * 0.7) + config.phase * 1.5) * 0.18;
      mote.position.z = config.position[2] + Math.cos(time * (config.drift * 0.82) + config.phase) * 0.26;
      mote.rotation.y = time * 0.12 + config.phase;
    }
  });

  return ambientMoteLayout.map((mote, index) => (
    <mesh
      key={`${mote.position[0]}-${index}`}
      ref={(element) => {
        moteRefs.current[index] = element;
      }}
      position={mote.position}
      scale={mote.scale}
    >
      <octahedronGeometry args={[1, 0]} />
      <meshToonMaterial color={mote.color} transparent opacity={0.18} depthWrite={false} />
    </mesh>
  ));
}

function SlimePond() {
  const pond = portfolioData.worldLayout.slimePond;

  return (
    <group position={pond.location}>
      <mesh receiveShadow rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.03, 0]}>
        <circleGeometry args={[pond.radius, 32]} />
        <meshToonMaterial color="#7fd9ff" emissive="#7fd9ff" emissiveIntensity={0.55} />
      </mesh>
      <Float speed={1.3} rotationIntensity={0.18} floatIntensity={0.45}>
        <mesh castShadow position={[0, pond.mascotHeight, 0]}>
          <sphereGeometry args={[0.95, 22, 22]} />
          <meshToonMaterial color="#8be0ff" emissive="#56d4ff" emissiveIntensity={1.1} transparent opacity={0.95} />
        </mesh>
      </Float>
    </group>
  );
}

function RoyalRoadProps() {
  return (
    <>
      <mesh castShadow position={[-3.5, 0.85, 3]}>
        <boxGeometry args={[1.2, 1, 1.8]} />
        <meshToonMaterial color="#7d5638" />
      </mesh>
      <mesh castShadow position={[-3.5, 1.5, 3]}>
        <coneGeometry args={[1.15, 1.1, 4]} />
        <meshToonMaterial color="#c04b3a" />
      </mesh>
      <mesh castShadow position={[3.7, 1.1, 5]}>
        <cylinderGeometry args={[0.22, 0.22, 2.2, 8]} />
        <meshToonMaterial color="#97734d" />
      </mesh>
      <mesh castShadow position={[3.7, 2.45, 5]}>
        <boxGeometry args={[1.6, 0.16, 0.7]} />
        <meshToonMaterial color="#fff2bc" emissive="#ffd36e" emissiveIntensity={1.1} />
      </mesh>

      <mesh castShadow position={[-10.5, 1.7, -2.5]}>
        <cylinderGeometry args={[0.18, 0.24, 3.4, 8]} />
        <meshToonMaterial color="#7a5737" />
      </mesh>
      <mesh castShadow position={[-10.5, 3.35, -2.5]}>
        <boxGeometry args={[1.3, 0.7, 0.16]} />
        <meshToonMaterial color="#ff8f8a" emissive="#ff8f8a" emissiveIntensity={0.55} />
      </mesh>

      <mesh castShadow position={[10.2, 1.8, -1.4]}>
        <cylinderGeometry args={[0.18, 0.24, 3.6, 8]} />
        <meshToonMaterial color="#7a5737" />
      </mesh>
      <mesh castShadow position={[10.2, 3.4, -1.4]}>
        <boxGeometry args={[1.3, 0.7, 0.16]} />
        <meshToonMaterial color="#7ed7ff" emissive="#7ed7ff" emissiveIntensity={0.55} />
      </mesh>
    </>
  );
}

function CrystalCluster({ position, color, scale = 1 }) {
  return (
    <group position={position} scale={scale}>
      <mesh castShadow position={[0, 0.9, 0]}>
        <octahedronGeometry args={[0.8, 0]} />
        <meshToonMaterial color={color} emissive={color} emissiveIntensity={1.8} />
      </mesh>
      <mesh castShadow position={[-0.5, 0.55, 0.22]} rotation={[0.2, 0.2, 0]}>
        <octahedronGeometry args={[0.42, 0]} />
        <meshToonMaterial color={color} emissive={color} emissiveIntensity={1.3} />
      </mesh>
      <mesh castShadow position={[0.52, 0.45, -0.16]} rotation={[0.1, -0.3, 0]}>
        <octahedronGeometry args={[0.36, 0]} />
        <meshToonMaterial color={color} emissive={color} emissiveIntensity={1.15} />
      </mesh>
    </group>
  );
}

function AnimeBanner({ position, color, rotation = 0 }) {
  return (
    <group position={position} rotation={[0, rotation, 0]}>
      <mesh castShadow position={[0, 1.9, 0]}>
        <cylinderGeometry args={[0.08, 0.08, 3.8, 8]} />
        <meshToonMaterial color="#8c6741" />
      </mesh>
      <mesh castShadow position={[0.58, 3.1, 0]}>
        <boxGeometry args={[1.15, 1.6, 0.08]} />
        <meshToonMaterial color={color} emissive={color} emissiveIntensity={0.42} />
      </mesh>
      <mesh castShadow position={[0.95, 3.55, 0]}>
        <sphereGeometry args={[0.14, 12, 12]} />
        <meshToonMaterial color="#f8df93" emissive="#ffd783" emissiveIntensity={0.65} />
      </mesh>
    </group>
  );
}

export function BasketballCourt() {
  const court = portfolioData.minigames.basketballCourt;

  return (
    <group position={court.location}>
      <mesh receiveShadow position={[0, 0.02, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={court.size} />
        <meshToonMaterial color="#c96d42" />
      </mesh>
      <mesh receiveShadow position={[0, 0.025, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[2.2, 2.32, 40]} />
        <meshToonMaterial color="#f6e7d2" />
      </mesh>
      <mesh receiveShadow position={[0, 0.026, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[0.14, 18]} />
        <meshToonMaterial color="#f6e7d2" />
      </mesh>
      <mesh receiveShadow position={[0, 0.026, -6.3]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[7.2, 4.8]} />
        <meshToonMaterial color="#f6e7d2" />
      </mesh>
      <mesh receiveShadow position={[0, 0.026, -6.3]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[0.86, 0.98, 32]} />
        <meshToonMaterial color="#f6e7d2" />
      </mesh>
      <mesh receiveShadow position={[-4.1, 0.026, -8.98]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[3.8, 0.14]} />
        <meshToonMaterial color="#f6e7d2" />
      </mesh>
      <mesh receiveShadow position={[4.1, 0.026, -8.98]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[3.8, 0.14]} />
        <meshToonMaterial color="#f6e7d2" />
      </mesh>

      <mesh castShadow position={[0, 2.4, -8.4]}>
        <cylinderGeometry args={[0.2, 0.24, 4.8, 8]} />
        <meshToonMaterial color="#6e5a47" />
      </mesh>
      <mesh castShadow position={[0, 4.2, -8.05]}>
        <boxGeometry args={[2.8, 1.8, 0.16]} />
        <meshToonMaterial color="#eef8ff" emissive="#eef8ff" emissiveIntensity={0.18} />
      </mesh>
      <mesh castShadow position={[0, 3.45, -7.15]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.5, 0.055, 10, 24]} />
        <meshToonMaterial color="#ff9258" emissive="#ff9258" emissiveIntensity={0.55} />
      </mesh>
      <mesh castShadow position={[0, 3.08, -7.15]}>
        <coneGeometry args={[0.48, 0.76, 10, 1, true]} />
        <meshToonMaterial color="#fff6df" transparent opacity={0.68} />
      </mesh>

      <mesh castShadow position={[-5.8, 1.1, -5.8]}>
        <boxGeometry args={[0.22, 2.2, 0.22]} />
        <meshToonMaterial color="#876042" />
      </mesh>
      <mesh castShadow position={[-5.15, 2.1, -5.8]}>
        <planeGeometry args={[1.2, 0.9]} />
        <meshToonMaterial color="#ffb38f" emissive="#ffb38f" emissiveIntensity={0.25} side={2} />
      </mesh>

      <mesh castShadow position={[5.8, 1.1, -5.8]}>
        <boxGeometry args={[0.22, 2.2, 0.22]} />
        <meshToonMaterial color="#876042" />
      </mesh>
      <mesh castShadow position={[5.15, 2.1, -5.8]}>
        <planeGeometry args={[1.2, 0.9]} />
        <meshToonMaterial color="#8fdfff" emissive="#8fdfff" emissiveIntensity={0.25} side={2} />
      </mesh>

      <mesh castShadow position={[-3.8, 0.46, 7.1]}>
        <boxGeometry args={[2.4, 0.3, 0.8]} />
        <meshToonMaterial color="#78583a" />
      </mesh>
      <mesh castShadow position={[3.8, 0.46, 7.1]}>
        <boxGeometry args={[2.4, 0.3, 0.8]} />
        <meshToonMaterial color="#78583a" />
      </mesh>
    </group>
  );
}

export function VillageBackdrop() {
  return (
    <>
      <mesh position={[0, 18, -90]}>
        <circleGeometry args={[8, 32]} />
        <meshToonMaterial color="#fff1a8" emissive="#ffe58f" emissiveIntensity={0.88} />
      </mesh>

      <mesh receiveShadow position={[0, -1.5, -36]}>
        <boxGeometry args={[110, 24, 26]} />
        <meshToonMaterial color="#6f9d61" />
      </mesh>

      <mesh receiveShadow position={[-28, 4, -24]} rotation={[0.18, 0.35, 0]}>
        <coneGeometry args={[13, 14, 6]} />
        <meshToonMaterial color="#6f9f63" />
      </mesh>
      <mesh receiveShadow position={[27, 5, -30]} rotation={[0.14, -0.4, 0]}>
        <coneGeometry args={[16, 16, 6]} />
        <meshToonMaterial color="#82ae6f" />
      </mesh>
      <mesh receiveShadow position={[0, 7, -46]}>
        <coneGeometry args={[22, 19, 8]} />
        <meshToonMaterial color="#92bb7f" />
      </mesh>

      <group position={[0, 0, -42]}>
        <mesh castShadow position={[0, 8, 0]}>
          <boxGeometry args={[11, 16, 11]} />
          <meshToonMaterial color="#e1d7cb" />
        </mesh>
        <mesh castShadow position={[0, 19, 0]}>
          <coneGeometry args={[7.5, 9, 6]} />
          <meshToonMaterial color="#7393ce" />
        </mesh>
        <mesh castShadow position={[0, 16.5, 5.6]}>
          <boxGeometry args={[2.2, 6, 0.4]} />
          <meshToonMaterial color="#a4c2ff" emissive="#90b4ff" emissiveIntensity={0.8} />
        </mesh>
      </group>

      <SlimePond />
      <RoyalRoadProps />
      <CrystalCluster position={[-17, 0, -18]} color="#ffb4ea" scale={1.15} />
      <CrystalCluster position={[18, 0, -20]} color="#9fe5ff" scale={1.2} />
      <AnimeBanner position={[-7.6, 0, -6.5]} color="#ff9c83" rotation={0.1} />
      <AnimeBanner position={[8.2, 0, -8.2]} color="#7ddfff" rotation={-0.12} />
      <AnimeBanner position={[-2.4, 0, -22]} color="#d6a0ff" rotation={0.06} />

      {cloudLayout.map((cloud, index) => (
        <CloudBank key={`${cloud.position[0]}-${index}`} position={cloud.position} scale={cloud.scale} />
      ))}
      {flowerLayout.map((flower, index) => (
        <FlowerPatch key={`${flower.position[0]}-${index}`} position={flower.position} color={flower.color} scale={flower.scale} />
      ))}
    </>
  );
}

function OriginHouseModel() {
  return (
    <group>
      <mesh receiveShadow position={[0, 0.03, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[6.2, 6.2]} />
        <meshToonMaterial color="#cf965f" />
      </mesh>

      <mesh receiveShadow position={[0, 0.05, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[3.2, 3.2]} />
        <meshToonMaterial color="#75483a" />
      </mesh>

      <mesh castShadow receiveShadow position={[0, 2.15, -3.02]}>
        <boxGeometry args={[6.6, 4.3, 0.3]} />
        <meshToonMaterial color="#a3754d" />
      </mesh>
      <mesh castShadow receiveShadow position={[-3.02, 2.15, 0.3]}>
        <boxGeometry args={[0.3, 4.3, 5.8]} />
        <meshToonMaterial color="#a3754d" />
      </mesh>
      <mesh castShadow receiveShadow position={[3.02, 2.15, 0.3]}>
        <boxGeometry args={[0.3, 4.3, 5.8]} />
        <meshToonMaterial color="#a3754d" />
      </mesh>
      <mesh castShadow receiveShadow position={[-2.25, 2.15, 3.02]}>
        <boxGeometry args={[1.8, 4.3, 0.3]} />
        <meshToonMaterial color="#a3754d" />
      </mesh>
      <mesh castShadow receiveShadow position={[2.25, 2.15, 3.02]}>
        <boxGeometry args={[1.8, 4.3, 0.3]} />
        <meshToonMaterial color="#a3754d" />
      </mesh>

      <mesh castShadow position={[-2.15, 2.4, 3.2]}>
        <boxGeometry args={[1.2, 1.4, 0.12]} />
        <meshToonMaterial color="#ffe9ad" emissive="#ffcc77" emissiveIntensity={1.2} />
      </mesh>
      <mesh castShadow position={[2.15, 2.4, 3.2]}>
        <boxGeometry args={[1.2, 1.4, 0.12]} />
        <meshToonMaterial color="#ffe9ad" emissive="#ffcc77" emissiveIntensity={1.2} />
      </mesh>

      <mesh castShadow position={[-0.92, 1.55, 2.68]} rotation={[0, -1.12, 0]}>
        <boxGeometry args={[1.55, 3.1, 0.12]} />
        <meshToonMaterial color="#7d4530" />
      </mesh>
      <mesh castShadow position={[-0.42, 1.6, 2.92]}>
        <boxGeometry args={[0.16, 0.16, 0.05]} />
        <meshToonMaterial color="#e3bc74" emissive="#c79037" emissiveIntensity={0.25} />
      </mesh>

      <mesh castShadow receiveShadow position={[0, 4.45, 0]} rotation={[0, Math.PI / 4, 0]}>
        <coneGeometry args={[5.95, 2.8, 4]} />
        <meshToonMaterial color="#9a3040" />
      </mesh>
      <mesh castShadow position={[0, 2.9, 0]}>
        <boxGeometry args={[5.4, 0.12, 5.4]} />
        <meshToonMaterial color="#8a634a" />
      </mesh>

      <mesh castShadow position={[-1.65, 1.1, -1.45]}>
        <boxGeometry args={[1.6, 0.2, 1]} />
        <meshToonMaterial color="#593628" />
      </mesh>
      <mesh castShadow position={[-1.65, 1.55, -1.45]}>
        <boxGeometry args={[1.4, 0.9, 0.9]} />
        <meshToonMaterial color="#8d664e" />
      </mesh>
      <mesh castShadow position={[-1.65, 2.15, -1.45]}>
        <boxGeometry args={[1.1, 0.1, 0.8]} />
        <meshToonMaterial color="#a27a5c" />
      </mesh>

      <mesh castShadow position={[1.75, 1.6, -1.8]}>
        <boxGeometry args={[1.2, 2.2, 0.45]} />
        <meshToonMaterial color="#825c41" />
      </mesh>
      <mesh castShadow position={[1.75, 2.35, -1.62]}>
        <boxGeometry args={[1.3, 0.12, 0.8]} />
        <meshToonMaterial color="#ad8861" />
      </mesh>
      <mesh castShadow position={[1.75, 2.9, -1.62]}>
        <boxGeometry args={[1.3, 0.12, 0.8]} />
        <meshToonMaterial color="#ad8861" />
      </mesh>

      <mesh castShadow position={[0, 2.45, -2.55]}>
        <boxGeometry args={[1.45, 1.7, 0.35]} />
        <meshToonMaterial color="#afa096" />
      </mesh>
      <mesh castShadow position={[0, 2.95, -2.3]}>
        <boxGeometry args={[1.1, 0.6, 0.12]} />
        <meshToonMaterial color="#ffbe7b" emissive="#ff9b4e" emissiveIntensity={1.6} />
      </mesh>

      <Float speed={1.1} rotationIntensity={0.25} floatIntensity={0.28}>
        <mesh castShadow position={[0, 2.2, 0.3]}>
          <octahedronGeometry args={[0.3, 0]} />
          <meshToonMaterial color="#ffe4b8" emissive="#ffd38e" emissiveIntensity={1.95} />
        </mesh>
      </Float>

      <mesh castShadow position={[0, 6.05, 0]}>
        <sphereGeometry args={[0.36, 24, 24]} />
        <meshToonMaterial color="#ffd081" emissive="#ffd081" emissiveIntensity={1.45} />
      </mesh>
    </group>
  );
}

function ArmoryModel() {
  return (
    <group>
      <mesh receiveShadow position={[0, 0.03, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[7.6, 4.8]} />
        <meshToonMaterial color="#294868" />
      </mesh>
      <mesh castShadow receiveShadow position={[0, 2.15, -2.42]}>
        <boxGeometry args={[8.2, 4.3, 0.28]} />
        <meshToonMaterial color="#28405d" />
      </mesh>
      <mesh castShadow receiveShadow position={[-4.02, 2.15, 0]}>
        <boxGeometry args={[0.28, 4.3, 5.4]} />
        <meshToonMaterial color="#28405d" />
      </mesh>
      <mesh castShadow receiveShadow position={[4.02, 2.15, 0]}>
        <boxGeometry args={[0.28, 4.3, 5.4]} />
        <meshToonMaterial color="#28405d" />
      </mesh>
      <mesh castShadow receiveShadow position={[-2.52, 2.15, 2.42]}>
        <boxGeometry args={[2.25, 4.3, 0.28]} />
        <meshToonMaterial color="#28405d" />
      </mesh>
      <mesh castShadow receiveShadow position={[2.52, 2.15, 2.42]}>
        <boxGeometry args={[2.25, 4.3, 0.28]} />
        <meshToonMaterial color="#28405d" />
      </mesh>
      <mesh castShadow position={[-1.12, 1.55, 2.2]} rotation={[0, -1.05, 0]}>
        <boxGeometry args={[1.8, 3.2, 0.12]} />
        <meshToonMaterial color="#36567d" />
      </mesh>
      <mesh castShadow position={[0, 4.55, 0]}>
        <boxGeometry args={[7.2, 0.18, 4.6]} />
        <meshToonMaterial color="#4d6d93" />
      </mesh>
      <mesh castShadow position={[0, 5.15, 0]}>
        <octahedronGeometry args={[1.3, 0]} />
        <meshToonMaterial color="#95ebff" emissive="#7fe2ff" emissiveIntensity={3.2} />
      </mesh>
      <mesh castShadow position={[0, 5.9, 0]}>
        <boxGeometry args={[6.8, 0.2, 4.2]} />
        <meshToonMaterial color="#5d7da6" />
      </mesh>
      <mesh position={[0, 4.55, 2.95]}>
        <planeGeometry args={[4.8, 1.1]} />
        <meshToonMaterial color="#c3f7ff" emissive="#7fe2ff" emissiveIntensity={2.5} />
      </mesh>
      <mesh castShadow position={[-2.75, 1.55, -1.2]}>
        <boxGeometry args={[1.35, 2.7, 0.45]} />
        <meshToonMaterial color="#35506e" />
      </mesh>
      <mesh castShadow position={[-2.75, 2.25, -1.02]}>
        <boxGeometry args={[1.5, 0.12, 0.9]} />
        <meshToonMaterial color="#6ea5d6" />
      </mesh>
      <mesh castShadow position={[-2.75, 2.95, -1.02]}>
        <boxGeometry args={[1.5, 0.12, 0.9]} />
        <meshToonMaterial color="#6ea5d6" />
      </mesh>
      <mesh castShadow position={[2.65, 1.45, -1.1]}>
        <boxGeometry args={[1.4, 2.4, 0.5]} />
        <meshToonMaterial color="#35506e" />
      </mesh>
      <mesh castShadow position={[0, 1.25, -1.55]}>
        <boxGeometry args={[1.7, 0.22, 1.1]} />
        <meshToonMaterial color="#7da6d9" />
      </mesh>
      <mesh castShadow position={[0, 2.05, -1.55]}>
        <octahedronGeometry args={[0.4, 0]} />
        <meshToonMaterial color="#d9fbff" emissive="#9ef2ff" emissiveIntensity={2} />
      </mesh>
    </group>
  );
}

function ArchiveModel() {
  return (
    <group>
      <mesh receiveShadow position={[0, 0.03, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[10.4, 5.8]} />
        <meshToonMaterial color="#2f1f44" />
      </mesh>
      <mesh castShadow receiveShadow position={[0, 3.1, -2.82]}>
        <boxGeometry args={[11, 6.1, 0.32]} />
        <meshToonMaterial color="#3b2c4c" />
      </mesh>
      <mesh castShadow receiveShadow position={[-5.38, 3.1, 0]}>
        <boxGeometry args={[0.32, 6.1, 5.9]} />
        <meshToonMaterial color="#3b2c4c" />
      </mesh>
      <mesh castShadow receiveShadow position={[5.38, 3.1, 0]}>
        <boxGeometry args={[0.32, 6.1, 5.9]} />
        <meshToonMaterial color="#3b2c4c" />
      </mesh>
      <mesh castShadow receiveShadow position={[-3.35, 3.1, 2.82]}>
        <boxGeometry args={[3.25, 6.1, 0.32]} />
        <meshToonMaterial color="#3b2c4c" />
      </mesh>
      <mesh castShadow receiveShadow position={[3.35, 3.1, 2.82]}>
        <boxGeometry args={[3.25, 6.1, 0.32]} />
        <meshToonMaterial color="#3b2c4c" />
      </mesh>
      <mesh castShadow position={[0, 6.45, 0]}>
        <boxGeometry args={[9.8, 0.18, 5.2]} />
        <meshToonMaterial color="#56356a" />
      </mesh>
      <mesh castShadow position={[0, 7.05, 0]}>
        <boxGeometry args={[8.8, 0.18, 4.4]} />
        <meshToonMaterial color="#6c4290" />
      </mesh>
      <mesh castShadow position={[0, 2.75, 3.28]}>
        <boxGeometry args={[4.2, 3.4, 0.22]} />
        <meshToonMaterial color="#c995ff" emissive="#c48cff" emissiveIntensity={1.6} />
      </mesh>
      <mesh castShadow position={[-3.35, 2.15, -1.3]}>
        <boxGeometry args={[1.4, 4.2, 0.42]} />
        <meshToonMaterial color="#4e3164" />
      </mesh>
      <mesh castShadow position={[-3.35, 2.2, 0]}>
        <boxGeometry args={[1.4, 4.2, 0.42]} />
        <meshToonMaterial color="#4e3164" />
      </mesh>
      <mesh castShadow position={[-3.35, 2.2, 1.3]}>
        <boxGeometry args={[1.4, 4.2, 0.42]} />
        <meshToonMaterial color="#4e3164" />
      </mesh>
      <mesh castShadow position={[3.35, 1.35, -1.4]}>
        <boxGeometry args={[2, 0.24, 1.4]} />
        <meshToonMaterial color="#6c467f" />
      </mesh>
      <mesh castShadow position={[3.35, 2.1, -1.4]}>
        <boxGeometry args={[1.3, 1.1, 1]} />
        <meshToonMaterial color="#7e59a3" />
      </mesh>
      <mesh castShadow position={[0, 1.2, -1.55]}>
        <cylinderGeometry args={[1, 1.2, 0.24, 20]} />
        <meshToonMaterial color="#6d4a82" />
      </mesh>
      <mesh castShadow position={[0, 2.15, -1.55]}>
        <octahedronGeometry args={[0.46, 0]} />
        <meshToonMaterial color="#edd8ff" emissive="#d498ff" emissiveIntensity={2.2} />
      </mesh>
      <Float speed={1.1} rotationIntensity={0.4} floatIntensity={0.6}>
        <mesh castShadow position={[0, 7.9, 0]}>
          <icosahedronGeometry args={[1.1, 1]} />
          <meshToonMaterial color="#e1c4ff" emissive="#c48cff" emissiveIntensity={2.3} />
        </mesh>
      </Float>
    </group>
  );
}

function GuildModel() {
  return (
    <group>
      <mesh receiveShadow position={[0, 0.03, 0.2]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[12.2, 8]} />
        <meshToonMaterial color="#5d5546" />
      </mesh>
      <mesh castShadow receiveShadow position={[0, 4.15, -4.08]}>
        <boxGeometry args={[13, 8.1, 0.34]} />
        <meshToonMaterial color="#5a5f67" />
      </mesh>
      <mesh castShadow receiveShadow position={[-6.28, 4.15, 0.15]}>
        <boxGeometry args={[0.34, 8.1, 8.1]} />
        <meshToonMaterial color="#5a5f67" />
      </mesh>
      <mesh castShadow receiveShadow position={[6.28, 4.15, 0.15]}>
        <boxGeometry args={[0.34, 8.1, 8.1]} />
        <meshToonMaterial color="#5a5f67" />
      </mesh>
      <mesh castShadow receiveShadow position={[-3.95, 4.15, 4.18]}>
        <boxGeometry args={[4, 8.1, 0.34]} />
        <meshToonMaterial color="#5a5f67" />
      </mesh>
      <mesh castShadow receiveShadow position={[3.95, 4.15, 4.18]}>
        <boxGeometry args={[4, 8.1, 0.34]} />
        <meshToonMaterial color="#5a5f67" />
      </mesh>
      <mesh castShadow position={[0, 9.6, 0]} rotation={[0, Math.PI / 4, 0]}>
        <coneGeometry args={[8.4, 4, 4]} />
        <meshToonMaterial color="#8a704f" />
      </mesh>
      <mesh castShadow position={[0, 8.2, 0]}>
        <boxGeometry args={[11.8, 0.2, 7.6]} />
        <meshToonMaterial color="#72614e" />
      </mesh>
      <mesh position={[0, 2.7, 4.52]}>
        <planeGeometry args={[3.6, 2.4]} />
        <meshToonMaterial color="#ffe194" emissive="#ffcc7a" emissiveIntensity={1.5} />
      </mesh>
      <mesh castShadow position={[0, 1.9, 4.6]}>
        <boxGeometry args={[2.2, 3.7, 0.25]} />
        <meshToonMaterial color="#573d2c" />
      </mesh>
      <mesh castShadow position={[0, 1.55, 3.75]} rotation={[0, -1.05, 0]}>
        <boxGeometry args={[2.2, 3.5, 0.14]} />
        <meshToonMaterial color="#6e4c38" />
      </mesh>
      <mesh castShadow position={[0, 12.2, 0]}>
        <cylinderGeometry args={[0.18, 0.18, 4.4, 8]} />
        <meshToonMaterial color="#e3be71" />
      </mesh>
      <mesh castShadow position={[0, 14.8, 0]} rotation={[0, 0, Math.PI / 4]}>
        <boxGeometry args={[2.1, 2.1, 0.22]} />
        <meshToonMaterial color="#ffe3a1" emissive="#ffcc7a" emissiveIntensity={1.65} />
      </mesh>
      <mesh castShadow position={[-3.45, 2.25, -2.2]}>
        <boxGeometry args={[1.6, 3.6, 0.5]} />
        <meshToonMaterial color="#6d665f" />
      </mesh>
      <mesh castShadow position={[3.45, 2.25, -2.2]}>
        <boxGeometry args={[1.6, 3.6, 0.5]} />
        <meshToonMaterial color="#6d665f" />
      </mesh>
      <mesh castShadow position={[0, 1.15, -1.9]}>
        <boxGeometry args={[3.1, 0.24, 1.8]} />
        <meshToonMaterial color="#947557" />
      </mesh>
      <mesh castShadow position={[0, 2.1, -1.9]}>
        <boxGeometry args={[2.4, 1.1, 0.5]} />
        <meshToonMaterial color="#ffe8b1" emissive="#ffcf73" emissiveIntensity={0.9} />
      </mesh>
      <mesh castShadow position={[0, 2.95, -1.9]}>
        <boxGeometry args={[0.75, 0.75, 0.75]} />
        <meshToonMaterial color="#f4d28d" emissive="#ffc862" emissiveIntensity={1.1} />
      </mesh>
    </group>
  );
}

function LandmarkModel({ id }) {
  if (id === 'house') return <OriginHouseModel />;
  if (id === 'store') return <ArmoryModel />;
  if (id === 'archives') return <ArchiveModel />;
  return <GuildModel />;
}

export function DistrictLandmark({ district, onHover }) {
  return (
    <group position={district.location}>
      <mesh
        position={[0, district.sensorOffset[1], district.sensorOffset[2] - 0.6]}
        onPointerOver={(event) => {
          event.stopPropagation();
          onHover(district.id);
          document.body.style.cursor = 'pointer';
        }}
        onPointerOut={(event) => {
          event.stopPropagation();
          onHover(null);
          document.body.style.cursor = 'auto';
        }}
      >
        <boxGeometry args={[district.sensorSize[0] * 2, district.sensorSize[1] * 2, 1.4]} />
        <meshBasicMaterial transparent opacity={0} depthWrite={false} />
      </mesh>
      <LandmarkModel id={district.id} />
    </group>
  );
}

export function WorldDecor() {
  return (
    <>
      <StonePath />
      <AmbientMotes />

      <CrystalCluster position={[-12, 0, -3]} color="#ffd18b" scale={0.9} />
      <CrystalCluster position={[12, 0, -14]} color="#a4e7ff" scale={0.95} />
      <CrystalCluster position={[0, 0, -26]} color="#ddb4ff" scale={1.1} />

      {treeLayout.map((tree, index) => (
        <PineTree key={`${tree.position[0]}-${index}`} position={tree.position} scale={tree.scale} />
      ))}

      {lanternLayout.map((lantern, index) => (
        <RuneLantern key={`${lantern.position[0]}-${index}`} position={lantern.position} color={lantern.color} />
      ))}
    </>
  );
}
