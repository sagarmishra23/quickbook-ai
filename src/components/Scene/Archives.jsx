import React, { useRef } from "react"
import { useFrame } from "@react-three/fiber"
import { Text } from "@react-three/drei"
import * as THREE from "three"
import { useStore } from '../../store/useStore'

export function Archives() {
  const isFocused = useStore((s) => s.focusedObject === 'projects')

  const coreRef = useRef()
  const layersRef = useRef([])
  const fragmentsRef = useRef([])

  const focusSpread = useRef(0)
  const emissiveIntensity = useRef(0.2)

  const PROJECTS = [
    { title: "FOOD AI", role: "UI/AI INT." },
    { title: "NEXUS APP", role: "REACT UX" },
    { title: "VOID OS", role: "3D SPATIAL" },
    { title: "QUANTUM", role: "BRANDING" }
  ]

  useFrame((state, delta) => {
    // STATE MACHINE
    if (isFocused) {
      focusSpread.current = THREE.MathUtils.lerp(focusSpread.current, 0.8, delta * 3)
      emissiveIntensity.current = THREE.MathUtils.lerp(emissiveIntensity.current, 0.8, delta * 3)
    } else {
      focusSpread.current = THREE.MathUtils.lerp(focusSpread.current, 0, delta * 3)
      emissiveIntensity.current = THREE.MathUtils.lerp(emissiveIntensity.current, 0.2, delta * 3)
    }

    if (coreRef.current) {
        coreRef.current.material.emissiveIntensity = emissiveIntensity.current
    }

    // Layers separate and float slightly
    layersRef.current.forEach((layer, i) => {
      if (!layer) return;
      
      const targetZ = i * 0.15 * (1 + focusSpread.current) 
      layer.position.z = THREE.MathUtils.lerp(layer.position.z, targetZ, delta * 4)
      
      // Gentle floating motion tied to layer depth
      layer.position.y = Math.sin(state.clock.elapsedTime + i) * 0.05
      
      // Slight rotation drift
      const targetRotZ = Math.sin(state.clock.elapsedTime * 0.5 + i) * 0.03
      layer.rotation.z = THREE.MathUtils.lerp(layer.rotation.z, targetRotZ, delta * 2)
    })

    // Fragments orbit chaotically but deliberately
    fragmentsRef.current.forEach((frag, i) => {
        if (!frag) return;
        const angle = (i / fragmentsRef.current.length) * Math.PI * 2 + state.clock.elapsedTime * 0.1
        const radius = 1.0 + focusSpread.current
        
        frag.position.x = Math.cos(angle) * radius
        frag.position.y = Math.sin(state.clock.elapsedTime * 1.5 + i) * 0.8
        frag.position.z = Math.sin(angle) * (radius * 0.5)
        
        // Tumbling effect
        frag.rotation.x += delta * 1.5
        frag.rotation.y += delta * 1.5
    })
  })

  return (
    <group>
      {/* 🟪 1. CORE SLAB */}
      <mesh ref={coreRef} receiveShadow castShadow>
        <boxGeometry args={[1.5, 2.0, 0.05]} /> 
        <meshStandardMaterial
          color="#111111"
          emissive="#a020f0"
          emissiveIntensity={0.2}
          roughness={0.2}
        />
      </mesh>

      {/* 🟪 2. FLOATING LAYERS WITH TEXT */}
      <group position={[0, 0, 0.05]}>
          {[...Array(4)].map((_, i) => (
            <group key={i} ref={(el) => (layersRef.current[i] = el)} position={[0, 0, i * 0.1]}>
              <mesh castShadow receiveShadow>
                <boxGeometry args={[1.6, 2.1, 0.02]} />
                <meshStandardMaterial
                  color="#1a1a1a"
                  emissive="#a020f0"
                  emissiveIntensity={0.15}
                  roughness={0.2}
                  transparent
                  opacity={0.6 - i * 0.1}
                />
              </mesh>
              <Text position={[0, 0.4, 0.02]} fontSize={0.18} color="#ffffff" fillOpacity={isFocused ? 1 : 0.2} anchorX="center">
                {PROJECTS[i].title}
              </Text>
              <Text position={[0, 0.1, 0.02]} fontSize={0.09} color="#a020f0" fillOpacity={isFocused ? 1 : 0} anchorX="center">
                {PROJECTS[i].role}
              </Text>
            </group>
          ))}
      </group>

      {/* ✨ 3. MICRO FRAGMENTS */}
      {[...Array(12)].map((_, i) => (
        <mesh key={i} ref={(el) => (fragmentsRef.current[i] = el)} castShadow>
          <boxGeometry args={[0.08, 0.15, 0.02]} />
          <meshStandardMaterial
            color="#a020f0"
            emissive="#a020f0"
            emissiveIntensity={1.5}
            transparent
            opacity={0.8}
            roughness={0.0}
            metalness={1.0}
          />
        </mesh>
      ))}
    </group>
  )
}
