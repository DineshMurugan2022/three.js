import React, { useState } from 'react'
import App from './App'
import TestFallback from './components/TestFallback'
import ErrorBoundary from './components/ErrorBoundary'
import './index.css'

export default function TestPage() {
  const [showFallback, setShowFallback] = useState(false)

  return (
    <div>
      <div style={{ 
        position: 'fixed', 
        top: 0, 
        left: 0, 
        right: 0, 
        background: '#333', 
        color: 'white', 
        padding: '10px', 
        zIndex: 10000,
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center'
      }}>
        <h2 style={{ margin: 0 }}>Portfolio Test Page</h2>
        <div>
          <button 
            onClick={() => setShowFallback(false)}
            style={{ 
              background: !showFallback ? '#4cc9f0' : '#666', 
              color: 'white', 
              border: 'none', 
              padding: '8px 16px', 
              borderRadius: '4px',
              marginRight: '10px',
              cursor: 'pointer'
            }}
          >
            Auto Detect
          </button>
          <button 
            onClick={() => setShowFallback(true)}
            style={{ 
              background: showFallback ? '#f72585' : '#666', 
              color: 'white', 
              border: 'none', 
              padding: '8px 16px', 
              borderRadius: '4px',
              cursor: 'pointer'
            }}
          >
            Force Fallback
          </button>
        </div>
      </div>
      
      <div style={{ marginTop: '60px' }}>
        <ErrorBoundary>
          {showFallback ? <TestFallback /> : <App />}
        </ErrorBoundary>
      </div>
    </div>
  )
}