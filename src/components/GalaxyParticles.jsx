import React, { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

const galaxyVertexShader = `
  uniform float time;
  uniform float size;
  uniform float radius;
  uniform float branches;
  uniform float randomness;
  uniform float spin;
  
  attribute float scale;
  attribute vec3 customColor;
  
  varying vec3 vColor;
  varying float vDistance;
  
  void main() {
    vec3 pos = position;
    
    // Spiral galaxy formation
    float angle = atan(pos.z, pos.x);
    float distance = length(pos.xz);
    
    // Spin particles based on distance
    float spinAngle = spin * distance;
    
    // Randomness
    float randomX = (position.x + position.y) * randomness;
    float randomZ = (position.z + position.y) * randomness;
    
    // Apply transformations
    pos.x = cos(angle + spinAngle) * distance + randomX;
    pos.z = sin(angle + spinAngle) * distance + randomZ;
    
    // Animate particles
    pos.y += sin(time * 0.5 + distance * 0.5) * 0.2;
    
    vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
    gl_PointSize = size * scale * (300.0 / -mvPosition.z);
    gl_Position = projectionMatrix * mvPosition;
    
    vColor = customColor;
    vDistance = distance;
  }
`

const galaxyFragmentShader = `
  varying vec3 vColor;
  varying float vDistance;
  uniform float time;
  
  void main() {
    // Create circular points with soft edges
    vec2 coord = gl_PointCoord - vec2(0.5);
    float len = length(coord);
    
    // Discard pixels outside circle
    if(len > 0.5) discard;
    
    // Create gradient
    float alpha = 1.0 - smoothstep(0.4, 0.5, len);
    
    // Pulsing effect based on distance from center
    float pulse = sin(time * 2.0 + vDistance * 0.5) * 0.1 + 0.9;
    
    // Core brightness
    float coreGlow = 1.0 - smoothstep(0.0, 8.0, vDistance);
    
    // Combine effects
    vec3 color = vColor * pulse;
    color += vec3(1.0, 0.8, 0.4) * coreGlow * 0.5;
    
    gl_FragColor = vec4(color, alpha);
  }
`

export default function GalaxyParticles() {
  const pointsRef = useRef()
  const count = 30000 // Reduced for better performance

  // Create particle attributes using useMemo for better performance
  const { positions, colors, scales } = useMemo(() => {
    const positions = new Float32Array(count * 3)
    const colors = new Float32Array(count * 3)
    const scales = new Float32Array(count)

    for (let i = 0; i < count; i++) {
      const i3 = i * 3
      
      // Position
      const radius = Math.random() * 10
      const spin = 0.5
      const branches = 4
      
      const branchAngle = Math.floor(Math.random() * branches) * (Math.PI * 2) / branches
      const angle = branchAngle + Math.random() * 0.5
      
      positions[i3] = Math.cos(angle) * radius
      positions[i3 + 1] = (Math.random() - 0.5) * 2
      positions[i3 + 2] = Math.sin(angle) * radius
      
      // Color - gradient from center to outer edge
      const color = new THREE.Color()
      if (radius < 2) {
        color.setRGB(1.0, 0.8, 0.2) // Yellow-white core
      } else if (radius < 5) {
        color.setRGB(0.8, 0.4, 0.8) // Purple middle
      } else {
        color.setRGB(0.2, 0.4, 1.0) // Blue outer
      }
      
      colors[i3] = color.r
      colors[i3 + 1] = color.g
      colors[i3 + 2] = color.b
      
      // Scale variation
      scales[i] = Math.random() * 0.5 + 0.1
    }
    
    return { positions, colors, scales }
  }, [])

  const uniforms = useRef({
    time: { value: 0 },
    size: { value: 2.0 },
    radius: { value: 5.0 },
    branches: { value: 4.0 },
    randomness: { value: 0.2 },
    spin: { value: 0.5 }
  })

  useFrame((state) => {
    if (pointsRef.current) {
      pointsRef.current.material.uniforms.time.value = state.clock.getElapsedTime()
    }
  })

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={count}
          array={positions}
          itemSize={3}
        />
        <bufferAttribute
          attach="attributes-customColor"
          count={count}
          array={colors}
          itemSize={3}
        />
        <bufferAttribute
          attach="attributes-scale"
          count={count}
          array={scales}
          itemSize={1}
        />
      </bufferGeometry>
      <shaderMaterial
        vertexShader={galaxyVertexShader}
        fragmentShader={galaxyFragmentShader}
        uniforms={uniforms.current}
        blending={THREE.AdditiveBlending}
        depthWrite={false}
        transparent={true}
      />
    </points>
  )
}