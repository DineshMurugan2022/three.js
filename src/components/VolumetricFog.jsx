import React, { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

const fogVertexShader = `
  varying vec3 vWorldPos;
  varying vec3 vViewDirection;
  
  void main() {
    vec4 worldPos = modelMatrix * vec4(position, 1.0);
    vWorldPos = worldPos.xyz;
    
    vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
    vViewDirection = -mvPosition.xyz;
    
    gl_Position = projectionMatrix * mvPosition;
  }
`

const fogFragmentShader = `
  uniform float time;
  uniform vec3 fogColor;
  uniform float fogDensity;
  uniform vec3 windDirection;
  uniform float noiseScale;
  uniform float animationSpeed;
  
  varying vec3 vWorldPos;
  varying vec3 vViewDirection;
  
  // Classic 3D noise function
  float mod289(float x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
  vec4 mod289(vec4 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
  vec4 perm(vec4 x) { return mod289(((x * 34.0) + 1.0) * x); }
  
  float noise(vec3 p) {
    vec3 a = floor(p);
    vec3 d = p - a;
    d = d * d * (3.0 - 2.0 * d);
    
    vec4 b = a.xxyy + vec4(0.0, 1.0, 0.0, 1.0);
    vec4 k1 = perm(b.xyxy);
    vec4 k2 = perm(k1.xyxy + b.zzww);
    
    vec4 c = k2 + a.zzzz;
    vec4 k3 = perm(c);
    vec4 k4 = perm(c + 1.0);
    
    vec4 o1 = fract(k3 * (1.0 / 41.0));
    vec4 o2 = fract(k4 * (1.0 / 41.0));
    
    vec4 o3 = o2 * d.z + o1 * (1.0 - d.z);
    vec2 o4 = o3.yw * d.x + o3.xz * (1.0 - d.x);
    
    return o4.y * d.y + o4.x * (1.0 - d.y);
  }
  
  void main() {
    // Create layered fog with time-based movement
    vec3 pos = vWorldPos * noiseScale;
    pos.xz += windDirection * time * animationSpeed;
    
    // Fractal noise for more natural cloud-like appearance
    float f = 0.0;
    f += 0.5 * noise(pos);
    f += 0.25 * noise(pos * 2.0);
    f += 0.125 * noise(pos * 4.0);
    f += 0.0625 * noise(pos * 8.0);
    
    // Fade with height for more realistic distribution
    float heightFactor = smoothstep(0.0, 15.0, vWorldPos.y);
    float heightDensity = mix(1.0, 0.2, heightFactor);
    f *= heightDensity;
    
    // Density control with some variation
    f *= fogDensity * (0.8 + 0.2 * sin(time * 0.1 + vWorldPos.x * 0.1));
    
    // Light scattering effect
    vec3 viewDir = normalize(vViewDirection);
    float scatter = pow(max(0.0, dot(viewDir, vec3(0.2, 0.8, 0.1))), 2.0);
    f += scatter * 0.1;
    
    // Color variation
    vec3 color = mix(fogColor * 0.8, fogColor * 1.2, f);
    
    gl_FragColor = vec4(color, f);
  }
`

export default function VolumetricFog() {
  const meshRef = useRef()
  
  const uniforms = useRef({
    time: { value: 0 },
    fogColor: { value: new THREE.Color(0.6, 0.6, 0.8) },
    fogDensity: { value: 0.15 },
    windDirection: { value: new THREE.Vector3(0.5, 0.0, 0.7) },
    noiseScale: { value: 0.05 },
    animationSpeed: { value: 0.05 }
  })

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.material.uniforms.time.value = state.clock.getElapsedTime()
    }
  })

  return (
    <mesh ref={meshRef} position={[0, 5, 0]}>
      <boxGeometry args={[50, 20, 50]} />
      <shaderMaterial
        vertexShader={fogVertexShader}
        fragmentShader={fogFragmentShader}
        uniforms={uniforms.current}
        transparent={true}
        blending={THREE.NormalBlending}
        side={THREE.BackSide}
        depthWrite={false}
      />
    </mesh>
  )
}