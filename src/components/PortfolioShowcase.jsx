import React, { useState } from 'react'
import './PortfolioShowcase.css'

export default function PortfolioShowcase() {
  const [activeProject, setActiveProject] = useState(0)

  const projects = [
    {
      id: 1,
      title: "3D E-Commerce Experience",
      description: "An immersive shopping experience built with Three.js and React, featuring realistic product visualization and interactive controls.",
      technologies: ["Three.js", "React", "WebGL", "GSAP"],
      image: "https://images.unsplash.com/photo-1551836022-d5d88e9218df?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=500&q=80",
      link: "#"
    },
    {
      id: 2,
      title: "Architectural Visualization",
      description: "Real-time architectural walkthrough with dynamic lighting, reflections, and post-processing effects.",
      technologies: ["Three.js", "Blender", "GLSL", "WebXR"],
      image: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=500&q=80",
      link: "#"
    },
    {
      id: 3,
      title: "Interactive Data Visualization",
      description: "Complex data sets visualized in 3D space with animated transitions and user-controlled parameters.",
      technologies: ["Three.js", "D3.js", "WebGL", "JavaScript"],
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=500&q=80",
      link: "#"
    }
  ]

  return (
    <div className="portfolio-showcase">
      <div className="showcase-header">
        <h2>Featured Projects</h2>
        <p>Explore my latest work in 3D development</p>
      </div>
      
      <div className="showcase-content">
        <div className="project-image">
          <img src={projects[activeProject].image} alt={projects[activeProject].title} />
        </div>
        
        <div className="project-details">
          <h3>{projects[activeProject].title}</h3>
          <p>{projects[activeProject].description}</p>
          
          <div className="technologies">
            <h4>Technologies Used:</h4>
            <div className="tech-tags">
              {projects[activeProject].technologies.map((tech, index) => (
                <span key={index} className="tech-tag">{tech}</span>
              ))}
            </div>
          </div>
          
          <div className="project-actions">
            <button className="view-project">View Project</button>
            <button className="view-code">View Code</button>
          </div>
        </div>
      </div>
      
      <div className="project-navigation">
        {projects.map((project, index) => (
          <button
            key={project.id}
            className={`nav-dot ${activeProject === index ? 'active' : ''}`}
            onClick={() => setActiveProject(index)}
          >
            {project.title}
          </button>
        ))}
      </div>
    </div>
  )
}