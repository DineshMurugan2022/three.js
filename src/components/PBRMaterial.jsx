import React, { useMemo } from 'react'
import { useThree, extend } from '@react-three/fiber'
import * as THREE from 'three'

// Custom PBR shader material
const pbrVertexShader = `
  varying vec3 vNormal;
  varying vec3 vViewDirection;
  varying vec3 vWorldPos;
  varying vec2 vUv;

  void main() {
    vUv = uv;
    vNormal = normalize(normalMatrix * normal);
    
    vec4 worldPos = modelMatrix * vec4(position, 1.0);
    vWorldPos = worldPos.xyz;
    
    vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
    vViewDirection = -mvPosition.xyz;
    
    gl_Position = projectionMatrix * mvPosition;
  }
`

const pbrFragmentShader = `
  uniform vec3 baseColor;
  uniform float metallic;
  uniform float roughness;
  uniform vec3 lightPosition;
  uniform vec3 lightColor;
  uniform vec3 viewPosition;
  
  varying vec3 vNormal;
  varying vec3 vViewDirection;
  varying vec3 vWorldPos;
  varying vec2 vUv;
  
  const float PI = 3.14159265359;
  
  // Normal Distribution function (GGX)
  float D_GGX(float dotNH, float roughness) {
    float alpha = roughness * roughness;
    float alpha2 = alpha * alpha;
    float denom = dotNH * dotNH * (alpha2 - 1.0) + 1.0;
    return alpha2 / (PI * denom * denom);
  }
  
  // Fresnel function (Schlick approximation)
  vec3 F_Schlick(float cosTheta, vec3 F0) {
    return F0 + (1.0 - F0) * pow(1.0 - cosTheta, 5.0);
  }
  
  // Visibility function (Smith)
  float V_Smith(float dotNL, float dotNV, float roughness) {
    float alpha = roughness * roughness;
    float alpha2 = alpha * alpha;
    
    float ggxV = dotNL * sqrt(dotNV * dotNV * (1.0 - alpha2) + alpha2);
    float ggxL = dotNV * sqrt(dotNL * dotNL * (1.0 - alpha2) + alpha2);
    
    return 0.5 / (ggxV + ggxL);
  }
  
  void main() {
    // Normalized vectors
    vec3 N = normalize(vNormal);
    vec3 V = normalize(vViewDirection);
    vec3 L = normalize(lightPosition - vWorldPos);
    vec3 H = normalize(V + L);
    
    // Calculate angles
    float dotNL = max(dot(N, L), 0.0);
    float dotNV = max(dot(N, V), 0.0);
    float dotNH = max(dot(N, H), 0.0);
    float dotVH = max(dot(V, H), 0.0);
    
    // Calculate reflectance at normal incidence
    vec3 F0 = vec3(0.04);
    F0 = mix(F0, baseColor, metallic);
    
    // Cook-Torrance BRDF
    float D = D_GGX(dotNH, roughness);
    vec3 F = F_Schlick(dotVH, F0);
    float V = V_Smith(dotNL, dotNV, roughness);
    
    // Specular contribution
    vec3 specular = D * F * V;
    
    // Diffuse contribution
    vec3 kS = F;
    vec3 kD = vec3(1.0) - kS;
    kD *= 1.0 - metallic;
    
    vec3 diffuse = kD * baseColor / PI;
    
    // Combine diffuse and specular
    vec3 color = (diffuse + specular) * lightColor * dotNL;
    
    // Add ambient lighting
    color += baseColor * 0.1;
    
    gl_FragColor = vec4(color, 1.0);
  }
`

export default function PBRMaterial({ baseColor = new THREE.Color(1, 1, 1), metallic = 0.5, roughness = 0.5 }) {
  const { camera } = useThree()
  
  const uniforms = useMemo(() => ({
    baseColor: { value: baseColor },
    metallic: { value: metallic },
    roughness: { value: roughness },
    lightPosition: { value: new THREE.Vector3(10, 10, 10) },
    lightColor: { value: new THREE.Color(1, 1, 1) },
    viewPosition: { value: camera.position }
  }), [baseColor, metallic, roughness, camera.position])

  return (
    <shaderMaterial
      vertexShader={pbrVertexShader}
      fragmentShader={pbrFragmentShader}
      uniforms={uniforms}
      lights={false}
    />
  )
}