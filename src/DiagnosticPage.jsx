import React from 'react'
import WebGLDiagnostic from './components/WebGLDiagnostic'
import './index.css'

export default function DiagnosticPage() {
  return (
    <div style={{ 
      padding: '20px', 
      background: 'linear-gradient(135deg, #1a1a2e, #16213e, #0f3460)', 
      color: 'white', 
      minHeight: '100vh'
    }}>
      <h1>Portfolio Diagnostic</h1>
      <p>This page helps diagnose WebGL compatibility issues.</p>
      
      <div style={{ 
        background: 'rgba(0,0,0,0.3)', 
        padding: '20px', 
        borderRadius: '8px',
        marginTop: '20px'
      }}>
        <h2>WebGL Support Information</h2>
        <WebGLDiagnostic />
      </div>
      
      <div style={{ 
        background: 'rgba(0,0,0,0.3)', 
        padding: '20px', 
        borderRadius: '8px',
        marginTop: '20px'
      }}>
        <h2>About Your Graphics Hardware</h2>
        <p>
          Based on the error messages you've seen, your system has an Intel HD Graphics card 
          with limited WebGL support (Direct3D9Ex vs_3_0 ps_3_0). This is common with older 
          integrated graphics processors.
        </p>
        
        <h3>What This Means</h3>
        <ul>
          <li>Your hardware can't create modern WebGL contexts</li>
          <li>This is a permanent hardware limitation, not a software issue</li>
          <li>The fallback UI is the intended experience for your system</li>
        </ul>
        
        <h3>Fallback Features</h3>
        <p>Even without WebGL, you still have access to:</p>
        <ul>
          <li>CSS-based animated water effect</li>
          <li>Interactive skills visualization</li>
          <li>Portfolio showcase with project information</li>
          <li>Responsive design that works on all devices</li>
        </ul>
      </div>
    </div>
  )
}