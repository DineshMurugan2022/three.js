import React from 'react'
import { EffectComposer, Bloom, DepthOfField, Vignette, Noise, ChromaticAberration, ToneMapping } from '@react-three/postprocessing'
import { BlendFunction, KernelSize } from 'postprocessing'

export default function PostProcessing() {
  return (
    <EffectComposer>
      {/* Tone mapping for better color grading */}
      <ToneMapping />
      
      {/* Bloom effect for glowing elements */}
      <Bloom
        blendFunction={BlendFunction.SCREEN}
        intensity={0.7} // The bloom intensity.
        kernelSize={KernelSize.LARGE} // The blur kernel size.
        luminanceThreshold={0.2} // Luminance threshold. Raise this to mask out darker elements in the scene.
        luminanceSmoothing={0.025} // Smoothness of the luminance threshold. Range is [0, 1]
        resolutionScale={0.5} // The resolution scale.
      />
      
      {/* Depth of field effect */}
      <DepthOfField
        focusDistance={0.05} // Distance to focus on.
        focalLength={0.08} // The focal length.
        bokehScale={3} // The scale of the bokeh.
        height={600} // The height of the bokeh.
      />
      
      {/* Vignette effect for cinematic look */}
      <Vignette
        darkness={0.4} // The darkness of the vignette.
        eskil={false} // Enables or disables the Eskil's vignette technique.
        offset={0.3} // The offset of the vignette.
      />
      
      {/* Subtle noise for film-like texture */}
      <Noise
        premultiply // Premultiplies the noise.
        intensity={0.02} // The intensity of the noise.
      />
      
      {/* Chromatic aberration for stylistic effect */}
      <ChromaticAberration
        offset={[0.002, 0.002]} // The color offset.
      />
    </EffectComposer>
  )
}