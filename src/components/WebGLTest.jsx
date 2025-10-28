import React, { useState, useEffect } from 'react'
import WebGLDiagnostic from './WebGLDiagnostic'

export default function WebGLTest() {
  const [webglStatus, setWebglStatus] = useState('unknown')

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
    
    setWebglStatus(checkWebGL() ? 'supported' : 'not supported')
  }, [])

  return (
    <>
      <div style={{ 
        position: 'fixed', 
        top: 10, 
        right: 10, 
        background: 'rgba(0,0,0,0.7)', 
        color: 'white', 
        padding: '10px', 
        borderRadius: '5px',
        zIndex: 1000,
        fontSize: '12px'
      }}>
        <div>WebGL Status: {webglStatus}</div>
        {webglStatus === 'not supported' && (
          <div style={{ color: '#ff6b6b' }}>Showing fallback UI</div>
        )}
      </div>
      <WebGLDiagnostic />
    </>
  )
}