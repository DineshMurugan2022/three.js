import React, { useState } from 'react'
import './Navigation.css'

export default function Navigation() {
  const [activeSection, setActiveSection] = useState('home')

  const sections = [
    { id: 'home', label: 'Home', icon: '🏠' },
    { id: 'projects', label: 'Projects', icon: '💼' },
    { id: 'skills', label: 'Skills', icon: '⚙️' },
    { id: 'about', label: 'About', icon: '👤' },
    { id: 'contact', label: 'Contact', icon: '📧' }
  ]

  const handleSectionChange = (sectionId) => {
    setActiveSection(sectionId)
    // In a full implementation, this would trigger scene changes
    console.log(`Navigating to ${sectionId}`)
  }

  return (
    <nav className="navigation">
      <ul className="nav-list">
        {sections.map((section) => (
          <li 
            key={section.id} 
            className={`nav-item ${activeSection === section.id ? 'active' : ''}`}
            onClick={() => handleSectionChange(section.id)}
          >
            <span className="nav-icon">{section.icon}</span>
            <span className="nav-label">{section.label}</span>
          </li>
        ))}
      </ul>
    </nav>
  )
}