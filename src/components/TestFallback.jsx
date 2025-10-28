import React from 'react'
import { Canvas } from '@react-three/fiber'
import { OrbitControls, Stars } from '@react-three/drei'
import Scene from './Scene'
import FallbackWater from './FallbackWater'
import FallbackSkills from './FallbackSkills'
import '../App.css'

export default function TestFallback() {
  // Force fallback UI for testing
  const webglSupported = false

  if (!webglSupported) {
    return (
      <div className="app fallback">
        <div className="fallback-content">
          <h1>3D Interactive Portfolio</h1>
          <FallbackWater />
          <FallbackSkills />
          <p className="fallback-message">
            Your browser or graphics card doesn't support the required WebGL features for this 3D experience.
          </p>
          <p className="fallback-details">
            This portfolio requires modern WebGL support. Please try:
          </p>
          <ul className="fallback-suggestions">
            <li>Updating your graphics drivers</li>
            <li>Using a modern browser (Chrome, Firefox, Edge)</li>
            <li>Enabling hardware acceleration in your browser</li>
            <li>Using a device with dedicated graphics</li>
          </ul>
          <div className="fallback-showcase">
            <h2>Portfolio Showcase</h2>
            <div className="fallback-projects">
              <div className="fallback-project">
                <h3>3D E-Commerce Experience</h3>
                <p>Immersive shopping with realistic product visualization</p>
              </div>
              <div className="fallback-project">
                <h3>Architectural Visualization</h3>
                <p>Real-time walkthroughs with dynamic lighting</p>
              </div>
              <div className="fallback-project">
                <h3>Interactive Data Visualization</h3>
                <p>Complex data sets in 3D space</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="app">
      <Canvas camera={{ position: [0, 0, 10], fov: 75 }}>
        <Scene />
        <Stars radius={100} depth={50} count={5000} factor={4} />
        <OrbitControls enableZoom={true} enablePan={true} enableRotate={true} />
      </Canvas>
      <div className="ui-overlay">
        <h1 className="title">3D Interactive Portfolio</h1>
        <p className="instructions">Drag to rotate | Scroll to zoom | Right-click to pan</p>
      </div>
    </div>
  )
}