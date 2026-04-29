import React, { useEffect, useRef } from 'react';
import { KeyboardControls, Sky, Sparkles, useKeyboardControls } from '@react-three/drei';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { useStore } from '../../store/useStore';
import { portfolioData } from '../../data/portfolioData';
import { BasketballCourt, DistrictLandmark, VillageBackdrop, WorldDecor } from './WorldLandmarks';
import { VermiliorBot } from './VermiliorBot';

const keyboardMap = [
  { name: 'forward', keys: ['ArrowUp', 'KeyW'] },
  { name: 'backward', keys: ['ArrowDown', 'KeyS'] },
  { name: 'leftward', keys: ['ArrowLeft', 'KeyA'] },
  { name: 'rightward', keys: ['ArrowRight', 'KeyD'] },
  { name: 'run', keys: ['Shift'] },
];

const playerVector = new THREE.Vector3();
const movementVector = new THREE.Vector3();
const cameraTarget = new THREE.Vector3();
const lookTarget = new THREE.Vector3();
const forwardVector = new THREE.Vector3();
const rightVector = new THREE.Vector3();
const idleOffset = new THREE.Vector3();

const EYE_HEIGHT = 1.72;
const MIN_PITCH = -1.15;
const MAX_PITCH = 1.15;
const PLAYER_RADIUS = 0.52;
const basketballTrigger = portfolioData.minigames.basketballCourt.trigger;

function DaylightRig() {
  const ambientRef = useRef();
  const hemiRef = useRef();
  const sunRef = useRef();

  useFrame((state) => {
    const time = state.clock.elapsedTime;
    const pulseA = Math.sin(time * 0.14) * 0.04;
    const pulseB = Math.cos(time * 0.09 + 0.7) * 0.03;

    if (ambientRef.current) {
      ambientRef.current.intensity = 1.18 + pulseA;
    }
    if (hemiRef.current) {
      hemiRef.current.intensity = 1.15 + pulseB;
    }
    if (sunRef.current) {
      sunRef.current.intensity = 3.4 + pulseA + (pulseB * 0.6);
      sunRef.current.position.x = 26 + Math.sin(time * 0.05) * 0.8;
      sunRef.current.position.y = 30 + Math.cos(time * 0.04) * 0.5;
    }
  });

  return (
    <>
      <ambientLight ref={ambientRef} intensity={1.18} color="#fffaf1" />
      <hemisphereLight ref={hemiRef} intensity={1.15} color="#eef8ff" groundColor="#7fc86e" />
      <directionalLight
        ref={sunRef}
        position={[26, 30, 14]}
        intensity={3.4}
        color="#fff1c7"
        castShadow
        shadow-mapSize={[2048, 2048]}
      />
    </>
  );
}

const collisionBoxes = portfolioData.districts.flatMap((district) =>
  (district.collision ?? []).map((box) => ({
    minX: district.location[0] + box.center[0] - box.size[0] / 2,
    maxX: district.location[0] + box.center[0] + box.size[0] / 2,
    minZ: district.location[2] + box.center[2] - box.size[2] / 2,
    maxZ: district.location[2] + box.center[2] + box.size[2] / 2,
  }))
);

function collidesAt(x, z) {
  return collisionBoxes.some((box) =>
    x + PLAYER_RADIUS > box.minX &&
    x - PLAYER_RADIUS < box.maxX &&
    z + PLAYER_RADIUS > box.minZ &&
    z - PLAYER_RADIUS < box.maxZ
  );
}

function GroundPlane() {
  return (
    <>
      <mesh receiveShadow position={[0, -0.18, -10]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[74, 64]} />
        <meshToonMaterial color="#5f9f57" />
      </mesh>

      <mesh receiveShadow position={[0, -0.12, -12]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[66, 64]} />
        <meshToonMaterial color="#7fcf69" />
      </mesh>

      <mesh receiveShadow position={[0, -0.01, -11]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[15, 46]} />
        <meshToonMaterial color="#d9bf93" />
      </mesh>

      <mesh receiveShadow position={[0, -0.08, -11]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[24, 40, 48]} />
        <meshToonMaterial color="#67b65d" />
      </mesh>

      <mesh receiveShadow position={[0, 0.01, -11]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[17, 18.5, 40]} />
        <meshToonMaterial color="#ffe3a6" emissive="#ffcf71" emissiveIntensity={0.28} />
      </mesh>

      <mesh receiveShadow position={[0, -0.1, 22]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[120, 70]} />
        <meshToonMaterial color="#92d37f" />
      </mesh>
    </>
  );
}

function TestimonialTotem({ position, color, author }) {
  return (
    <group position={position}>
      <mesh castShadow position={[0, 1.2, 0]}>
        <cylinderGeometry args={[0.18, 0.24, 2.4, 8]} />
        <meshToonMaterial color="#9e744d" />
      </mesh>
      <mesh castShadow position={[0, 2.75, 0]}>
        <octahedronGeometry args={[0.42, 0]} />
        <meshToonMaterial color={color} emissive={color} emissiveIntensity={1.7} />
      </mesh>
      <mesh castShadow position={[0, 3.4, 0]}>
        <boxGeometry args={[1.7, 0.52, 0.12]} />
        <meshToonMaterial color="#fff2d3" emissive="#fff2d3" emissiveIntensity={0.32} />
      </mesh>
    </group>
  );
}

function PlayerController() {
  const playerRef = useRef();
  const lastFocusedRef = useRef(null);
  const lastMovingRef = useRef(false);
  const lastBasketballRef = useRef(false);
  const yawRef = useRef(Math.PI);
  const pitchRef = useRef(-0.08);
  const draggingRef = useRef(false);
  const [, getKeys] = useKeyboardControls();
  const { camera, gl } = useThree();
  const basketballActive = useStore((state) => state.basketballActive);
  const setFocusedObject = useStore((state) => state.setFocusedObject);
  const setPlayerPosition = useStore((state) => state.setPlayerPosition);
  const setPlayerMoving = useStore((state) => state.setPlayerMoving);
  const setBasketballActive = useStore((state) => state.setBasketballActive);
  const requestBasketballThrow = useStore((state) => state.requestBasketballThrow);

  useEffect(() => {
    const element = gl.domElement;
    element.style.cursor = 'grab';

    const updateLook = (movementX, movementY) => {
      yawRef.current -= movementX * 0.0026;
      pitchRef.current = THREE.MathUtils.clamp(
        pitchRef.current - movementY * 0.0022,
        MIN_PITCH,
        MAX_PITCH
      );
    };

    const handlePointerDown = (event) => {
      draggingRef.current = true;
      element.style.cursor = 'grabbing';
      if (document.pointerLockElement !== element) {
        element.requestPointerLock?.();
      } else if (basketballActive) {
        requestBasketballThrow();
      }
      event.preventDefault();
    };

    const handlePointerUp = () => {
      draggingRef.current = false;
      element.style.cursor = document.pointerLockElement === element ? 'none' : 'grab';
    };

    const handlePointerMove = (event) => {
      if (document.pointerLockElement === element || draggingRef.current) {
        updateLook(event.movementX, event.movementY);
      }
    };

    const handlePointerLockChange = () => {
      if (document.pointerLockElement === element) {
        element.style.cursor = 'none';
        return;
      }
      if (!draggingRef.current) {
        element.style.cursor = 'grab';
      }
    };

    const handleKeyDown = (event) => {
      if (!basketballActive) return;
      if (event.code === 'Space') {
        event.preventDefault();
        requestBasketballThrow();
      }
    };

    element.addEventListener('pointerdown', handlePointerDown);
    window.addEventListener('pointerup', handlePointerUp);
    window.addEventListener('pointermove', handlePointerMove);
    document.addEventListener('pointerlockchange', handlePointerLockChange);
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      element.removeEventListener('pointerdown', handlePointerDown);
      window.removeEventListener('pointerup', handlePointerUp);
      window.removeEventListener('pointermove', handlePointerMove);
      document.removeEventListener('pointerlockchange', handlePointerLockChange);
      window.removeEventListener('keydown', handleKeyDown);
      element.style.cursor = 'auto';
    };
  }, [basketballActive, gl, requestBasketballThrow]);

  useFrame((_, delta) => {
    if (!playerRef.current) return;

    const { forward, backward, leftward, rightward, run } = getKeys();

    movementVector.set(0, 0, 0);
    forwardVector.set(Math.sin(yawRef.current), 0, Math.cos(yawRef.current));
    rightVector.set(-forwardVector.z, 0, forwardVector.x);

    if (forward) movementVector.add(forwardVector);
    if (backward) movementVector.sub(forwardVector);
    if (leftward) movementVector.sub(rightVector);
    if (rightward) movementVector.add(rightVector);

    const isMoving = movementVector.lengthSq() > 0;
    if (lastMovingRef.current !== isMoving) {
      lastMovingRef.current = isMoving;
      setPlayerMoving(isMoving);
    }
    if (isMoving) {
      movementVector.normalize().multiplyScalar((run ? 8.4 : 5.2) * delta);
      const currentX = playerRef.current.position.x;
      const currentZ = playerRef.current.position.z;
      const nextX = THREE.MathUtils.clamp(currentX + movementVector.x, -28, 28);
      const nextZ = THREE.MathUtils.clamp(currentZ + movementVector.z, -42, 24);

      if (!collidesAt(nextX, currentZ)) {
        playerRef.current.position.x = nextX;
      }
      if (!collidesAt(playerRef.current.position.x, nextZ)) {
        playerRef.current.position.z = nextZ;
      }
    }

    playerVector.copy(playerRef.current.position);
    setPlayerPosition([playerVector.x, playerVector.y, playerVector.z]);

    const insideBasketballCourt =
      playerVector.x >= basketballTrigger.minX &&
      playerVector.x <= basketballTrigger.maxX &&
      playerVector.z >= basketballTrigger.minZ &&
      playerVector.z <= basketballTrigger.maxZ;

    if (lastBasketballRef.current !== insideBasketballCourt) {
      lastBasketballRef.current = insideBasketballCourt;
      setBasketballActive(insideBasketballCourt);
    }

    const time = _.clock.elapsedTime;
    idleOffset.set(
      Math.sin(time * 0.077) * 0.035,
      Math.sin(time * 0.098 + 1.1) * 0.025,
      Math.cos(time * 0.056 + 0.5) * 0.025
    );
    cameraTarget.set(playerVector.x, EYE_HEIGHT, playerVector.z).add(idleOffset);
    lookTarget.set(
      cameraTarget.x + Math.sin(yawRef.current) * Math.cos(pitchRef.current),
      cameraTarget.y + Math.sin(pitchRef.current),
      cameraTarget.z + Math.cos(yawRef.current) * Math.cos(pitchRef.current)
    );
    camera.position.lerp(cameraTarget, Math.min(1, delta * 10));
    camera.lookAt(lookTarget);

    let nearestId = null;
    let nearestDistance = Infinity;
    for (const district of portfolioData.districts) {
      const dx = playerVector.x - district.location[0];
      const dz = playerVector.z - district.location[2];
      const distance = dx * dx + dz * dz;
      if (distance < 58 && distance < nearestDistance) {
        nearestId = district.id;
        nearestDistance = distance;
      }
    }

    if (lastFocusedRef.current !== nearestId) {
      lastFocusedRef.current = nearestId;
      setFocusedObject(nearestId);
    }
  });

  return <group ref={playerRef} position={[0, 0, 12]} />;
}

export function IsekaiWorld() {
  const setHoveredObject = useStore((state) => state.setHoveredObject);

  return (
    <group>
      <color attach="background" args={['#9fd8ff']} />
      <fog attach="fog" args={['#bfe8ff', 48, 126]} />
      <Sky distance={450000} sunPosition={[12, 5.5, 6]} inclination={0.56} azimuth={0.18} turbidity={3.8} rayleigh={2.2} />

      <DaylightRig />
      <pointLight position={[-12, 7, -8]} intensity={30} distance={19} color="#ffc27f" />
      <pointLight position={[13, 7, -6]} intensity={36} distance={22} color="#70dfff" />
      <pointLight position={[0, 10, -16]} intensity={29} distance={22} color="#d39bff" />
      <pointLight position={[1, 11, -28]} intensity={32} distance={24} color="#ffd16b" />
      <pointLight position={[0, 6, 6]} intensity={18} distance={18} color="#ffb2c8" />
      <pointLight position={[0, 22, -34]} intensity={22} distance={40} color="#8fd3ff" />

      <Sparkles count={260} scale={[96, 32, 96]} position={[0, 11, -12]} size={2.8} speed={0.2} opacity={0.38} color="#fff6dd" />
      <Sparkles count={120} scale={[60, 12, 60]} position={[0, 2, -10]} size={3.6} speed={0.09} opacity={0.18} color="#ffd6ea" />
      <Sparkles count={90} scale={[80, 16, 80]} position={[0, 6, -14]} size={4.2} speed={0.06} opacity={0.12} color="#8fe9ff" />

      <GroundPlane />
      <BasketballCourt />
      <VillageBackdrop />
      <WorldDecor />

      {portfolioData.districts.map((district) => (
        <DistrictLandmark
          key={district.id}
          district={district}
          onHover={setHoveredObject}
        />
      ))}

      <VermiliorBot
        onHover={setHoveredObject}
      />

      {portfolioData.testimonials.map((testimonial) => (
        <TestimonialTotem
          key={testimonial.author}
          position={testimonial.position}
          color={testimonial.color}
          author={testimonial.author}
        />
      ))}

      <KeyboardControls map={keyboardMap}>
        <PlayerController />
      </KeyboardControls>
    </group>
  );
}
