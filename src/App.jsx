import React, { Suspense, useState, useEffect } from 'react'
import { Canvas } from '@react-three/fiber'
import { OrbitControls, Stars } from '@react-three/drei'
import Scene from './components/Scene'
import LoadingScreen from './components/LoadingScreen'
import Navigation from './components/Navigation'
import PortfolioShowcase from './components/PortfolioShowcase'
import FallbackWater from './components/FallbackWater'
import FallbackSkills from './components/FallbackSkills'
import WebGLTest from './components/WebGLTest'
import './App.css'

function App() {
  const [isLoading, setIsLoading] = useState(true)
  const [webglSupported, setWebglSupported] = useState(true)

  // Check for WebGL support
  useEffect(() => {
    const checkWebGL = () => {
      try {
        const canvas = document.createElement('canvas')
        const gl = canvas.getContext('webgl') || canvas.getContext('experimental-webgl')
        return !!gl
      } catch (e) {
        return false
      }
    }
    
    setWebglSupported(checkWebGL())
  }, [])

  const handleLoaded = () => {
    setIsLoading(false)
  }

  if (!webglSupported) {
    return (
      <div className="app fallback">
        <WebGLTest />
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
      <WebGLTest />
      {isLoading && <LoadingScreen onLoaded={handleLoaded} />}
      <Canvas camera={{ position: [0, 0, 10], fov: 75 }}>
        <Suspense fallback={null}>
          <Scene />
          <Stars radius={100} depth={50} count={5000} factor={4} />
          <OrbitControls enableZoom={true} enablePan={true} enableRotate={true} />
        </Suspense>
      </Canvas>
      <div className="ui-overlay">
        <h1 className="title">3D Interactive Portfolio</h1>
        <p className="instructions">Drag to rotate | Scroll to zoom | Right-click to pan</p>
        {!isLoading && <PortfolioShowcase />}
      </div>
      {!isLoading && <Navigation />}
    </div>
  )
}

export default App