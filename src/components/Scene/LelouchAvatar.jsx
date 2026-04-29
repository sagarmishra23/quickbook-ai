import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { useStore } from '../../store/useStore';

const bodyBob = new THREE.Vector3();

export function LelouchAvatar() {
  const rootRef = useRef();
  const hatRef = useRef();
  const hairRef = useRef();
  const leftArmRef = useRef();
  const rightArmRef = useRef();
  const leftLegRef = useRef();
  const rightLegRef = useRef();
  const sashRef = useRef();
  const isMoving = useStore((state) => state.playerMoving);

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    const stride = isMoving ? Math.sin(t * 10) : Math.sin(t * 2.5) * 0.2;
    const counterStride = isMoving ? Math.cos(t * 10) : Math.cos(t * 2.5) * 0.16;
    const bob = isMoving ? Math.abs(Math.sin(t * 10)) * 0.12 : Math.sin(t * 2) * 0.03;

    if (rootRef.current) {
      bodyBob.set(0, -0.58 + bob, 0);
      rootRef.current.position.copy(bodyBob);
      rootRef.current.rotation.z = THREE.MathUtils.lerp(rootRef.current.rotation.z, isMoving ? stride * 0.02 : 0, 0.12);
    }

    if (hatRef.current) {
      hatRef.current.rotation.x = 0.06 + counterStride * 0.03;
    }

    if (hairRef.current) {
      hairRef.current.rotation.x = Math.sin(t * 6) * 0.04 + (isMoving ? 0.08 : 0.02);
    }

    if (leftArmRef.current) {
      leftArmRef.current.rotation.x = 0.18 + stride * 0.75;
      leftArmRef.current.rotation.z = -0.18;
    }

    if (rightArmRef.current) {
      rightArmRef.current.rotation.x = 0.18 - stride * 0.75;
      rightArmRef.current.rotation.z = 0.18;
    }

    if (leftLegRef.current) {
      leftLegRef.current.rotation.x = -stride * 0.65;
    }

    if (rightLegRef.current) {
      rightLegRef.current.rotation.x = stride * 0.65;
    }

    if (sashRef.current) {
      sashRef.current.rotation.z = Math.sin(t * 7) * 0.2 + (isMoving ? stride * 0.06 : 0);
    }
  });

  return (
    <group ref={rootRef}>
      <mesh castShadow position={[0, 1.32, 0]}>
        <sphereGeometry args={[0.28, 24, 24]} />
        <meshToonMaterial color="#f7d6ba" />
      </mesh>

      <group ref={hairRef} position={[0, 1.42, -0.04]}>
        <mesh castShadow position={[0, 0.03, -0.02]}>
          <sphereGeometry args={[0.3, 18, 18, 0, Math.PI * 2, 0, Math.PI / 1.8]} />
          <meshToonMaterial color="#121212" />
        </mesh>
        <mesh castShadow position={[0, -0.02, 0.22]}>
          <boxGeometry args={[0.42, 0.18, 0.08]} />
          <meshToonMaterial color="#161616" />
        </mesh>
      </group>

      <group ref={hatRef} position={[0, 1.6, 0]}>
        <mesh castShadow position={[0, 0.08, 0]}>
          <cylinderGeometry args={[0.22, 0.26, 0.28, 20]} />
          <meshToonMaterial color="#d8a356" />
        </mesh>
        <mesh castShadow position={[0, -0.04, 0]}>
          <cylinderGeometry args={[0.46, 0.5, 0.06, 28]} />
          <meshToonMaterial color="#e7ba69" />
        </mesh>
        <mesh castShadow position={[0, 0.01, 0]}>
          <torusGeometry args={[0.29, 0.04, 8, 24]} />
          <meshToonMaterial color="#b6382a" />
        </mesh>
      </group>

      <mesh castShadow position={[0, 0.77, 0]}>
        <cylinderGeometry args={[0.26, 0.23, 0.95, 18]} />
        <meshToonMaterial color="#d04435" />
      </mesh>

      <mesh castShadow position={[0, 0.94, 0.24]}>
        <boxGeometry args={[0.24, 0.34, 0.08]} />
        <meshToonMaterial color="#f8ebde" />
      </mesh>

      <mesh position={[-0.08, 1.33, 0.27]}>
        <circleGeometry args={[0.022, 12]} />
        <meshBasicMaterial color="#111111" />
      </mesh>
      <mesh position={[0.08, 1.33, 0.27]}>
        <circleGeometry args={[0.022, 12]} />
        <meshBasicMaterial color="#111111" />
      </mesh>
      <mesh position={[0, 1.2, 0.28]}>
        <torusGeometry args={[0.05, 0.01, 6, 12, Math.PI]} />
        <meshBasicMaterial color="#b66d49" />
      </mesh>

      <mesh castShadow position={[0, 0.2, 0]}>
        <boxGeometry args={[0.38, 0.28, 0.34]} />
        <meshToonMaterial color="#2d65cf" />
      </mesh>

      <group ref={sashRef} position={[0, 0.42, 0.2]}>
        <mesh castShadow>
          <boxGeometry args={[0.72, 0.12, 0.08]} />
          <meshToonMaterial color="#f2cb58" />
        </mesh>
        <mesh castShadow position={[0.28, -0.18, 0]}>
          <boxGeometry args={[0.11, 0.42, 0.07]} />
          <meshToonMaterial color="#f2cb58" />
        </mesh>
      </group>

      <group ref={leftArmRef} position={[-0.34, 1.02, 0]}>
        <mesh castShadow position={[0, -0.34, 0]}>
          <capsuleGeometry args={[0.08, 0.55, 8, 12]} />
          <meshToonMaterial color="#f7d6ba" />
        </mesh>
      </group>

      <group ref={rightArmRef} position={[0.34, 1.02, 0]}>
        <mesh castShadow position={[0, -0.34, 0]}>
          <capsuleGeometry args={[0.08, 0.55, 8, 12]} />
          <meshToonMaterial color="#f7d6ba" />
        </mesh>
      </group>

      <group ref={leftLegRef} position={[-0.12, 0.03, 0]}>
        <mesh castShadow position={[0, -0.3, 0]}>
          <capsuleGeometry args={[0.085, 0.5, 8, 12]} />
          <meshToonMaterial color="#ebd0b8" />
        </mesh>
        <mesh castShadow position={[0, -0.69, 0.08]}>
          <boxGeometry args={[0.16, 0.08, 0.28]} />
          <meshToonMaterial color="#85502c" />
        </mesh>
      </group>

      <group ref={rightLegRef} position={[0.12, 0.03, 0]}>
        <mesh castShadow position={[0, -0.3, 0]}>
          <capsuleGeometry args={[0.085, 0.5, 8, 12]} />
          <meshToonMaterial color="#ebd0b8" />
        </mesh>
        <mesh castShadow position={[0, -0.69, 0.08]}>
          <boxGeometry args={[0.16, 0.08, 0.28]} />
          <meshToonMaterial color="#85502c" />
        </mesh>
      </group>
    </group>
  );
}
