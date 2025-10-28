import React from 'react'
import { Environment, Sky } from '@react-three/drei'
import WaterSurface from './WaterSurface'
import GalaxyParticles from './GalaxyParticles'
import VolumetricFog from './VolumetricFog'
import InteractiveGame from './InteractiveGame'
import PostProcessing from './PostProcessing'
import SkillsVisualization from './SkillsVisualization'

export default function Scene() {
  return (
    <>
      <ambientLight intensity={0.2} />
      <pointLight position={[10, 10, 10]} intensity={1} />
      <directionalLight position={[0, 10, 0]} intensity={0.5} />
      
      {/* Sky environment */}
      <Sky sunPosition={[100, 10, 100]} />
      <Environment preset="sunset" />
      
      {/* Water simulation */}
      <WaterSurface />
      
      {/* GPU Particles for galaxy effect */}
      <GalaxyParticles />
      
      {/* Volumetric fog effects */}
      <VolumetricFog />
      
      {/* Interactive 3D game elements */}
      <InteractiveGame />
      
      {/* Skills visualization */}
      <SkillsVisualization />
      
      {/* Post-processing effects */}
      <PostProcessing />
    </>
  )
}