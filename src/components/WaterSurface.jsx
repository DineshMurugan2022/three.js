import React, { useRef, useImperativeHandle, forwardRef } from 'react'
import { useFrame, extend, useThree } from '@react-three/fiber'
import { useTexture } from '@react-three/drei'
import * as THREE from 'three'

// Custom shader for water surface with reflections, refractions, and caustics
const waterVertexShader = `
  uniform float time;
  uniform float waveSpeed;
  uniform float waveHeight;
  uniform float waveFrequency;
  
  varying vec3 vWorldPos;
  varying vec3 vNormal;
  varying vec2 vUv;
  varying vec3 vViewDirection;
  varying vec3 vPosition;

  void main() {
    vUv = uv;
    vPosition = position;
    
    // Calculate wave displacement
    float wave1 = sin(position.x * waveFrequency + time * waveSpeed) * waveHeight;
    float wave2 = cos(position.z * waveFrequency * 0.7 + time * waveSpeed * 0.8) * waveHeight * 0.7;
    float wave3 = sin(position.x * waveFrequency * 1.3 + position.z * waveFrequency * 0.5 + time * waveSpeed * 1.2) * waveHeight * 0.5;
    
    vec3 pos = position;
    pos.y += wave1 + wave2 + wave3;
    
    // Calculate normal for lighting
    float dx = cos(position.x * waveFrequency + time * waveSpeed) * waveFrequency * waveHeight;
    float dz = -sin(position.z * waveFrequency * 0.7 + time * waveSpeed * 0.8) * waveFrequency * 0.7 * waveHeight * 0.7;
    vNormal = normalize(vec3(-dx, 1.0, -dz));
    
    vec4 worldPos = modelMatrix * vec4(pos, 1.0);
    vWorldPos = worldPos.xyz;
    
    vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
    vViewDirection = -mvPosition.xyz;
    
    gl_Position = projectionMatrix * mvPosition;
  }
`

const waterFragmentShader = `
  uniform float time;
  uniform vec3 waterColor;
  uniform vec3 skyColor;
  uniform float shininess;
  uniform sampler2D envMap;
  uniform float causticsIntensity;
  
  varying vec3 vWorldPos;
  varying vec3 vNormal;
  varying vec2 vUv;
  varying vec3 vViewDirection;
  varying vec3 vPosition;
  
  // Simple noise function for caustics
  float noise(vec2 p) {
    return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453);
  }
  
  // Fractal noise for more complex caustics
  float fractalNoise(vec2 p) {
    float f = 0.0;
    p = p * 3.0;
    f += 0.5 * noise(p);
    p = p * 2.0;
    f += 0.25 * noise(p);
    p = p * 2.0;
    f += 0.125 * noise(p);
    return f;
  }
  
  void main() {
    // Normalize vectors
    vec3 normal = normalize(vNormal);
    vec3 viewDirection = normalize(vViewDirection);
    
    // Basic water color
    vec3 baseColor = waterColor;
    
    // Fresnel effect for realistic water appearance
    float fresnel = pow(1.0 - max(dot(normal, viewDirection), 0.0), 3.0);
    
    // Reflection calculation
    vec3 reflection = reflect(-viewDirection, normal);
    vec3 reflectionColor = texture2D(envMap, reflection.xy * 0.5 + 0.5).rgb;
    
    // Refraction calculation
    vec3 refraction = refract(-viewDirection, normal, 0.9);
    vec3 refractionColor = texture2D(envMap, refraction.xy * 0.5 + 0.5).rgb;
    
    // Mix reflection and refraction based on fresnel
    vec3 reflectRefract = mix(refractionColor, reflectionColor, fresnel);
    
    // Mix water color with reflected/refracted environment
    vec3 finalColor = mix(baseColor, reflectRefract, 0.7);
    
    // Add specular highlights for waves
    float specular = pow(max(0.0, dot(reflection, vec3(0, 1, 0))), shininess);
    finalColor += vec3(specular * 0.8);
    
    // Add some foam at wave peaks
    float foam = smoothstep(0.7, 1.0, abs(sin(vUv.x * 30.0 + time) * sin(vUv.y * 30.0 + time)));
    finalColor = mix(finalColor, vec3(1.0), foam * 0.3);
    
    // Enhanced caustics effect
    vec2 causticsUv = vPosition.xz * 0.5 + time * 0.1;
    float causticsPattern = fractalNoise(causticsUv);
    causticsPattern *= fractalNoise(causticsUv * 2.0 + time * 0.2);
    
    // Animate caustics
    float caustics = sin(causticsPattern * 10.0 + time * 2.0) * 0.5 + 0.5;
    caustics *= causticsPattern;
    
    // Apply caustics only near surface
    float depthFactor = 1.0 - smoothstep(0.0, 5.0, abs(vPosition.y));
    caustics *= depthFactor;
    
    // Add caustics to final color
    vec3 causticsColor = vec3(0.8, 0.9, 1.0) * caustics * causticsIntensity;
    finalColor += causticsColor;
    
    gl_FragColor = vec4(finalColor, 0.85);
  }
`

const WaterSurface = forwardRef(({ position = [0, -2, 0], size = [20, 20] }, ref) => {
  const meshRef = useRef()
  const { scene, camera } = useThree()
  
  // Create a simple environment map
  const envMap = useTexture('https://raw.githubusercontent.com/mrdoob/three.js/master/examples/textures/cube/SwedishRoyalCastle/nx.jpg')
  
  useImperativeHandle(ref, () => meshRef.current)
  
  const uniforms = useRef({
    time: { value: 0 },
    waveSpeed: { value: 1.2 },
    waveHeight: { value: 0.4 },
    waveFrequency: { value: 2.5 },
    waterColor: { value: new THREE.Color(0.1, 0.3, 0.6) },
    skyColor: { value: new THREE.Color(0.4, 0.6, 1.0) },
    shininess: { value: 64.0 },
    envMap: { value: envMap },
    causticsIntensity: { value: 0.3 }
  })

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.material.uniforms.time.value = state.clock.getElapsedTime()
    }
  })

  return (
    <mesh ref={meshRef} rotation={[-Math.PI / 2, 0, 0]} position={position}>
      <planeGeometry args={[size[0], size[1], 128, 128]} />
      <shaderMaterial
        vertexShader={waterVertexShader}
        fragmentShader={waterFragmentShader}
        uniforms={uniforms.current}
        transparent={true}
        wireframe={false}
        side={THREE.DoubleSide}
      />
    </mesh>
  )
})

export default WaterSurface