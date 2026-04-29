import React, { useRef } from "react"
import { useFrame } from "@react-three/fiber"
import { Text } from "@react-three/drei"
import * as THREE from "three"
import { useStore } from '../../store/useStore'

export function Arsenal() {
  const cageRef = useRef()
  const coreRef = useRef()

  // Hook into the global spatial system instead of local click state
  const isFocused = useStore((s) => s.focusedObject === 'skills')

  // smooth values
  const coreScale = useRef(1)
  const emissiveIntensity = useRef(0.5)
  const cageRotationSpeed = useRef(0.01)
  const cageSpread = useRef(0)

  const skillNodes = useRef([])
  const SKILLS = ["React", "AI Tools", "Spatial UX", "ThreeJS", "Branding"]

  useFrame((state, delta) => {
    // idle rotation
    if (cageRef.current) {
        cageRef.current.rotation.y += cageRotationSpeed.current
        cageRef.current.rotation.x += cageRotationSpeed.current * 0.5
    }

    // STATE MACHINE (Engaged vs Idle)
    if (isFocused) {
      coreScale.current = THREE.MathUtils.lerp(coreScale.current, 1.4, delta * 3)
      emissiveIntensity.current = THREE.MathUtils.lerp(emissiveIntensity.current, 2.0, delta * 3)

      cageRotationSpeed.current = THREE.MathUtils.lerp(cageRotationSpeed.current, 0.002, delta * 3)
      cageSpread.current = THREE.MathUtils.lerp(cageSpread.current, 1.2, delta * 3)

      skillNodes.current.forEach((node, i) => {
        if (!node?.children) return;
        const angle = (i / skillNodes.current.length) * Math.PI * 2
        const radius = 2
        node.position.x = THREE.MathUtils.lerp(node.position.x, Math.cos(angle) * radius, delta * 3)
        node.position.z = THREE.MathUtils.lerp(node.position.z, Math.sin(angle) * radius, delta * 3)
        node.position.y = Math.sin(state.clock.elapsedTime * 2 + i) * 0.2

        const sphereMat = node.children[0]?.material;
        const textNode = node.children[1];
        if (sphereMat && typeof sphereMat.opacity !== 'undefined') {
            node.visible = true;
            sphereMat.opacity = THREE.MathUtils.lerp(sphereMat.opacity, 1, delta * 3);
            if (textNode && typeof textNode.fillOpacity !== 'undefined') {
                textNode.fillOpacity = sphereMat.opacity;
            }
        }
      })
    } else {
      coreScale.current = THREE.MathUtils.lerp(coreScale.current, 0.8, delta * 3)
      emissiveIntensity.current = THREE.MathUtils.lerp(emissiveIntensity.current, 0.5, delta * 3)
      cageRotationSpeed.current = THREE.MathUtils.lerp(cageRotationSpeed.current, 0.01, delta * 3)
      cageSpread.current = THREE.MathUtils.lerp(cageSpread.current, 0, delta * 3)

      skillNodes.current.forEach((node, i) => {
        if (!node?.children) return;
        node.position.x = THREE.MathUtils.lerp(node.position.x, 0, delta * 4)
        node.position.z = THREE.MathUtils.lerp(node.position.z, 0, delta * 4)
        
        const sphereMat = node.children[0]?.material;
        if (sphereMat && typeof sphereMat.opacity !== 'undefined') {
            sphereMat.opacity = THREE.MathUtils.lerp(sphereMat.opacity, 0, delta * 4)
            if (sphereMat.opacity < 0.05) node.visible = false;
        }
      })
    }

    // Apply values frame-by-frame
    if (coreRef.current) {
        coreRef.current.scale.setScalar(coreScale.current)
        coreRef.current.material.emissiveIntensity = emissiveIntensity.current
    }

    if (cageRef.current) {
        cageRef.current.children.forEach((child, i) => {
            // Distribute boxes on a sphere like a fracturing shell
            child.position.x = Math.sin(i * 2) * Math.cos(i) * cageSpread.current
            child.position.y = Math.sin(i) * cageSpread.current
            child.position.z = Math.cos(i * 2) * Math.cos(i) * cageSpread.current
        })
    }
  })

  return (
    <group>
      {/* 🔷 CORE */}
      <mesh ref={coreRef} castShadow receiveShadow>
        <icosahedronGeometry args={[0.5, 1]} />
        <meshStandardMaterial
          color="#00ffff"
          emissive="#00ffff"
          emissiveIntensity={0.5}
          roughness={0.1}
          metalness={0.8}
        />
      </mesh>

      {/* 🧊 CAGE */}
      <group ref={cageRef}>
        {[...Array(6)].map((_, i) => (
          <mesh key={i} castShadow receiveShadow>
            <boxGeometry args={[1.2, 1.2, 1.2]} />
            <meshStandardMaterial wireframe color="#00ffff" emissive="#00ffff" emissiveIntensity={0.2} transparent opacity={0.6}/>
          </mesh>
        ))}
      </group>

      {/* ✨ SKILL NODES WITH TEXT */}
      {[...Array(5)].map((_, i) => (
        <group
          key={i}
          ref={(el) => (skillNodes.current[i] = el)}
          visible={false}
        >
          <mesh castShadow>
            <sphereGeometry args={[0.15, 16, 16]} />
            <meshStandardMaterial
              color="#00ffff"
              emissive="#00ffff"
              emissiveIntensity={1.5}
              transparent
              opacity={0}
            />
          </mesh>
          <Text position={[0, -0.25, 0]} fontSize={0.12} color="#ffffff" transparent opacity={0}>
            {SKILLS[i]}
          </Text>
        </group>
      ))}
    </group>
  )
}
