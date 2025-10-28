import React from 'react'
import './FallbackSkills.css'

export default function FallbackSkills() {
  const skills = [
    { name: "Three.js", level: 95, color: "#0087ff" },
    { name: "WebGL", level: 90, color: "#ff3c00" },
    { name: "React", level: 85, color: "#61dafb" },
    { name: "Shaders", level: 80, color: "#ff00ff" },
    { name: "Animation", level: 88, color: "#00ff9d" },
    { name: "3D Modeling", level: 75, color: "#ffcc00" }
  ]

  return (
    <div className="fallback-skills">
      <h2>Technical Skills</h2>
      <div className="skills-container">
        {skills.map((skill, index) => (
          <div key={index} className="skill-item">
            <div className="skill-header">
              <span className="skill-name">{skill.name}</span>
              <span className="skill-level">{skill.level}%</span>
            </div>
            <div className="skill-bar">
              <div 
                className="skill-progress"
                style={{ 
                  width: `${skill.level}%`,
                  backgroundColor: skill.color
                }}
              ></div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}