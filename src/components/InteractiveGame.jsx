import React, { useRef, useState, useEffect, useContext } from 'react'
import { useFrame } from '@react-three/fiber'
import { Html, Text } from '@react-three/drei'
import * as THREE from 'three'
import PBRMaterial from './PBRMaterial'

// Create a context for communication between components
const SceneContext = React.createContext()

function InteractiveObject({ position, color, onClick, label, objectType = 'icosahedron', usePBR = false, isContact = false }) {
  const meshRef = useRef()
  const [hovered, setHovered] = useState(false)
  const [active, setActive] = useState(false)
  const [rotationSpeed, setRotationSpeed] = useState(0.01)

  useFrame((state) => {
    if (meshRef.current) {
      // Gentle floating animation
      meshRef.current.position.y = position[1] + Math.sin(state.clock.getElapsedTime() + position[0]) * 0.3
      // Rotation with hover effect
      meshRef.current.rotation.x += rotationSpeed * 0.5
      meshRef.current.rotation.y += rotationSpeed
      meshRef.current.rotation.z += rotationSpeed * 0.3
    }
  })

  // Change rotation speed on hover
  useEffect(() => {
    if (hovered) {
      setRotationSpeed(0.03)
    } else {
      setRotationSpeed(0.01)
    }
  }, [hovered])

  // Geometry based on object type
  const getGeometry = () => {
    switch (objectType) {
      case 'sphere':
        return <sphereGeometry args={[1, 32, 32]} />
      case 'torus':
        return <torusGeometry args={[1, 0.4, 16, 100]} />
      case 'box':
        return <boxGeometry args={[1.5, 1.5, 1.5]} />
      case 'contact':
        return <torusKnotGeometry args={[0.8, 0.3, 128, 32]} />
      default:
        return <icosahedronGeometry args={[1, 0]} />
    }
  }

  // Material based on PBR setting
  const getMaterial = () => {
    if (usePBR) {
      return (
        <PBRMaterial 
          baseColor={new THREE.Color(hovered ? '#ff6b6b' : color)}
          metallic={0.8}
          roughness={hovered ? 0.2 : 0.4}
        />
      )
    } else {
      return (
        <meshStandardMaterial 
          color={hovered ? '#ff6b6b' : color} 
          metalness={isContact ? 0.9 : 0.7}
          roughness={isContact ? 0.1 : 0.3}
          emissive={hovered ? new THREE.Color('#ff6b6b').multiplyScalar(0.2) : new THREE.Color(color).multiplyScalar(0.1)}
          emissiveIntensity={hovered ? 0.5 : 0.2}
        />
      )
    }
  }

  return (
    <group position={position}>
      <mesh
        ref={meshRef}
        onClick={onClick}
        onPointerOver={() => setHovered(true)}
        onPointerOut={() => setHovered(false)}
        scale={active ? 1.3 : hovered ? 1.2 : 1}
      >
        {getGeometry()}
        {getMaterial()}
      </mesh>
      <Html distanceFactor={15} center>
        <div 
          style={{
            color: 'white',
            background: 'rgba(0,0,0,0.7)',
            padding: '6px 12px',
            borderRadius: '20px',
            opacity: hovered ? 1 : 0.8,
            transition: 'all 0.3s',
            pointerEvents: 'none',
            fontSize: '14px',
            fontWeight: 'bold',
            border: hovered ? '1px solid #ff6b6b' : '1px solid transparent',
            transform: hovered ? 'scale(1.1)' : 'scale(1)'
          }}
        >
          {label}
        </div>
      </Html>
    </group>
  )
}

function FloatingText({ position, text, color }) {
  const textRef = useRef()
  
  useFrame((state) => {
    if (textRef.current) {
      // Gentle floating and rotation
      textRef.current.position.y = position[1] + Math.sin(state.clock.getElapsedTime()) * 0.2
      textRef.current.rotation.y = Math.sin(state.clock.getElapsedTime() * 0.5) * 0.1
    }
  })
  
  return (
    <Text
      ref={textRef}
      position={position}
      color={color}
      fontSize={0.5}
      maxWidth={10}
      textAlign="center"
      font="https://fonts.gstatic.com/s/raleway/v14/1Ptrg8zYS_SKggPNwK4vaqI.woff"
      anchorX="center"
      anchorY="middle"
    >
      {text}
    </Text>
  )
}

export default function InteractiveGame() {
  const [showContactForm, setShowContactForm] = useState(false)
  
  const objects = [
    { position: [-6, 2, -2], color: '#4cc9f0', label: 'Web Projects', objectType: 'sphere', usePBR: true },
    { position: [0, 3, -4], color: '#f72585', label: 'Mobile Apps', objectType: 'torus', usePBR: false },
    { position: [6, 1, -1], color: '#7209b7', label: '3D Art', objectType: 'box', usePBR: true },
    { position: [-4, 0, -6], color: '#3a0ca3', label: 'Skills', objectType: 'icosahedron', usePBR: false },
    { position: [5, 0, -5], color: '#4361ee', label: 'Experience', objectType: 'sphere', usePBR: true },
    { position: [8, 2, 2], color: '#06d6a0', label: 'Contact Me', objectType: 'contact', usePBR: true, isContact: true }
  ]

  const floatingTexts = [
    { position: [0, 5, 0], text: 'Interactive 3D Portfolio', color: '#ffd166' },
    { position: [-8, 0, 0], text: 'Explore My Work', color: '#06d6a0' },
    { position: [8, 0, 0], text: 'Creative Solutions', color: '#ff9e00' }
  ]

  const handleClick = (index) => {
    if (objects[index].isContact) {
      // Toggle contact form visibility
      setShowContactForm(prev => !prev)
      return
    }
    
    // In a real implementation, this would open a modal or navigate to a detail page
    console.log(`Clicked on ${objects[index].label}`)
    
    // Visual feedback
    const element = document.createElement('div')
    element.style.position = 'fixed'
    element.style.top = '50%'
    element.style.left = '50%'
    element.style.transform = 'translate(-50%, -50%)'
    element.style.padding = '20px'
    element.style.background = 'rgba(0,0,0,0.8)'
    element.style.color = 'white'
    element.style.borderRadius = '10px'
    element.style.zIndex = '1000'
    element.style.fontSize = '24px'
    element.style.textAlign = 'center'
    element.innerHTML = `<h3>${objects[index].label}</h3><p>Click to explore this project in detail</p>`
    
    document.body.appendChild(element)
    
    setTimeout(() => {
      document.body.removeChild(element)
    }, 2000)
  }

  return (
    <SceneContext.Provider value={{ showContactForm, setShowContactForm }}>
      <group>
        {objects.map((obj, index) => (
          <InteractiveObject
            key={index}
            position={obj.position}
            color={obj.color}
            label={obj.label}
            objectType={obj.objectType}
            usePBR={obj.usePBR}
            isContact={obj.isContact}
            onClick={() => handleClick(index)}
          />
        ))}
        
        {floatingTexts.map((text, index) => (
          <FloatingText
            key={`text-${index}`}
            position={text.position}
            text={text.text}
            color={text.color}
          />
        ))}
        
        {/* Central crystal-like object representing the portfolio owner */}
        <mesh position={[0, 0, 0]}>
          <octahedronGeometry args={[1.8, 0]} />
          <PBRMaterial 
            baseColor={new THREE.Color('#ffd166')}
            metallic={0.9}
            roughness={0.1}
          />
        </mesh>
      </group>
    </SceneContext.Provider>
  )
}