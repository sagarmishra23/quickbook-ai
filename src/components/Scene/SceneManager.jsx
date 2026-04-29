import React from 'react';
import { Canvas } from '@react-three/fiber';
import { useStore } from '../../store/useStore';
import { Gateway } from './Gateway';
import { IsekaiWorld } from './IsekaiWorld';

export function SceneManager() {
  const gameState = useStore((s) => s.gameState);

  return (
    <Canvas 
      style={{ position: 'absolute', inset: 0 }}
      shadows 
      dpr={[1, 1.5]}
      gl={{ antialias: true, alpha: false }}
      camera={{ position: [0, 2.5, 6], fov: 45 }}
    >
      <color attach="background" args={['#020204']} />
      
      {/* Route based on game state */}
      {gameState === 'gateway' && <Gateway />}
      {gameState === 'isekai' && <IsekaiWorld />}
      
    </Canvas>
  );
}
