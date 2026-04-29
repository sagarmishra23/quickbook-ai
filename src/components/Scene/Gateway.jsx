import React, { useRef, useEffect, useState } from 'react';
import { CameraControls, BakeShadows, Float, Text } from '@react-three/drei';
import { Portal } from './Portal';
import { MonolithicRoom } from './MonolithicRoom';
import { useStore } from '../../store/useStore';

export function Gateway() {
  const controlsRef = useRef();
  const transitionTimeoutRef = useRef();
  const [isTransporting, setIsTransporting] = useState(false);
  const setGameState = useStore((s) => s.setGameState);

  useEffect(() => {
    if (controlsRef.current) {
      // Look directly at the Portal
      controlsRef.current.setLookAt(0, 0.5, 6, 0, 0, -10, false);
    }
  }, []);

  useEffect(() => () => {
    if (transitionTimeoutRef.current) {
      clearTimeout(transitionTimeoutRef.current);
    }
  }, []);

  const beginTransport = () => {
    if (isTransporting) return;
    setIsTransporting(true);
    document.body.style.cursor = 'auto';

    if (controlsRef.current) {
      controlsRef.current.setLookAt(0, 0.6, 4.2, 0, 0.1, -10, true);
    }

    transitionTimeoutRef.current = setTimeout(() => {
      setGameState('isekai');
    }, 1800);
  };

  return (
    <>
      <CameraControls 
        ref={controlsRef} 
        makeDefault 
        dollySpeed={0} 
        minPolarAngle={Math.PI / 4} 
        maxPolarAngle={Math.PI / 2 - 0.15} 
        mouseButtons={{ left: 1, middle: 0, right: 0 }} 
      />
      
      <MonolithicRoom />
      
      {/* 
        We use a simple interactive mesh over the Portal 
        to trigger the transport.
      */}
      <group position={[0, 1.0, -10]}>
        <Portal activating={isTransporting} />

        <Float speed={1.2} rotationIntensity={0.12} floatIntensity={0.35}>
          <group position={[0, 3.8, 0.4]}>
            <Text
              fontSize={0.5}
              color="#f9f7f1"
              anchorX="center"
              outlineWidth={0.02}
              outlineColor="#050505"
            >
              THE ISEKAI PORTFOLIO
            </Text>
            <Text
              position={[0, -0.75, 0]}
              fontSize={0.22}
              color={isTransporting ? '#ffd4a8' : '#97e8ff'}
              anchorX="center"
            >
              {isTransporting ? 'Transport sequence initiating...' : 'Enter the world and explore each district'}
            </Text>
          </group>
        </Float>
        
        {/* Invisible Click Target */}
        <mesh 
          position={[0, 0, 0]} 
          onClick={(e) => {
            e.stopPropagation();
            beginTransport();
          }}
          onPointerOver={() => { if (!isTransporting) document.body.style.cursor = 'pointer'; }}
          onPointerOut={() => { document.body.style.cursor = 'auto'; }}
        >
          <sphereGeometry args={[2.5]} />
          <meshBasicMaterial transparent opacity={0} depthWrite={false} />
        </mesh>
      </group>

      <ambientLight intensity={0.12} color="#eef5ff" />
      <directionalLight position={[4, 10, 6]} intensity={0.35} color="#edf7ff" />
      <pointLight position={[0, 1.2, -9.1]} intensity={8} distance={9} color="#ff9b54" />
      <pointLight position={[0, 2.2, -10.8]} intensity={6} distance={11} color="#7fe8ff" />
      <BakeShadows />
    </>
  );
}
