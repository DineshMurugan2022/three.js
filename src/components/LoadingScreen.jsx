import React, { useState, useEffect } from 'react'
import './LoadingScreen.css'

export default function LoadingScreen({ onLoaded }) {
  const [progress, setProgress] = useState(0)
  const [isVisible, setIsVisible] = useState(true)

  useEffect(() => {
    // Simulate loading progress
    const timer = setInterval(() => {
      setProgress(prev => {
        const newProgress = prev + Math.random() * 10
        if (newProgress >= 100) {
          clearInterval(timer)
          // Hide loading screen after a short delay
          setTimeout(() => {
            setIsVisible(false)
            onLoaded()
          }, 500)
          return 100
        }
        return newProgress
      })
    }, 200)

    return () => clearInterval(timer)
  }, [onLoaded])

  if (!isVisible) return null

  return (
    <div className="loading-screen">
      <div className="loading-content">
        <div className="loading-spinner"></div>
        <h1 className="loading-title">Interactive 3D Portfolio</h1>
        <p className="loading-subtitle">Loading immersive experience...</p>
        <div className="loading-progress">
          <div 
            className="loading-progress-bar" 
            style={{ width: `${progress}%` }}
          ></div>
        </div>
        <p className="loading-status">{Math.round(progress)}% Complete</p>
      </div>
    </div>
  )
}