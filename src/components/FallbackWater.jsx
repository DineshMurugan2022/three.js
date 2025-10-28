import React from 'react'
import './FallbackWater.css'

export default function FallbackWater() {
  return (
    <div className="water-fallback-container">
      <div className="water-fallback">
        <div className="wave"></div>
        <div className="wave wave2"></div>
        <div className="wave wave3"></div>
        <div className="wave wave4"></div>
      </div>
      <div className="water-content">
        <h2>Interactive 3D Portfolio</h2>
        <p>Experience cutting-edge WebGL graphics</p>
      </div>
    </div>
  )
}