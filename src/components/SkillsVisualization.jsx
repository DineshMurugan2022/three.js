import React, { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import './SkillsVisualization.css'

function SkillOrb({ position, size, color, label, level }) {
  const meshRef = useRef()
  
  useFrame((state) => {
    if (meshRef.current) {
      // Gentle floating animation
      meshRef.current.position.y = position[1] + Math.sin(state.clock.getElapsedTime() + position[0]) * 0.2
      // Slow rotation
      meshRef.current.rotation.y += 0.005
    }
  })

  return (
    <group position={position}>
      <mesh ref={meshRef}>
        <sphereGeometry args={[size, 32, 32]} />
        <meshStandardMaterial 
          color={color} 
          emissive={color}
          emissiveIntensity={0.2}
          metalness={0.7}
          roughness={0.3}
        />
      </mesh>
      <mesh position={[0, size + 0.3, 0]}>
        <ringGeometry args={[0.8, 1, 32]} />
        <meshBasicMaterial 
          color={color} 
          transparent={true}
          opacity={0.7}
        />
      </mesh>
    </group>
  )
}

export default function SkillsVisualization() {
  const skills = [
    { id: 1, name: "Three.js", level: 95, color: "#0087ff", position: [0, 3, 0], size: 1.2 },
    { id: 2, name: "WebGL", level: 90, color: "#ff3c00", position: [-3, 1, -2], size: 1.0 },
    { id: 3, name: "React", level: 85, color: "#61dafb", position: [3, 1, -2], size: 1.0 },
    { id: 4, name: "Shaders", level: 80, color: "#ff00ff", position: [-2, 0, -4], size: 0.9 },
    { id: 5, name: "Animation", level: 88, color: "#00ff9d", position: [2, 0, -4], size: 0.9 },
    { id: 6, name: "3D Modeling", level: 75, color: "#ffcc00", position: [0, -1, -5], size: 0.8 }
  ]

  return (
    <group position={[0, 0, -10]}>
      {skills.map((skill) => (
        <SkillOrb
          key={skill.id}
          position={skill.position}
          size={skill.size}
          color={skill.color}
          label={skill.name}
          level={skill.level}
        />
      ))}
      
      {/* Connecting lines */}
      <line>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            count={skills.length}
            array={new Float32Array(skills.flatMap(s => s.position))}
            itemSize={3}
          />
        </bufferGeometry>
        <lineBasicMaterial color="#ffffff" transparent={true} opacity={0.3} />
      </line>
    </group>
  )
}