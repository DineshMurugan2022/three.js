  import React, { useState, useEffect } from 'react'

export default function WebGLDiagnostic() {
  const [diagnostics, setDiagnostics] = useState({})

  useEffect(() => {
    const runDiagnostics = () => {
      try {
        // Create canvas
        const canvas = document.createElement('canvas')
        
        // Test basic WebGL support
        const gl = canvas.getContext('webgl') || canvas.getContext('experimental-webgl')
        const webgl1Supported = !!gl
        
        // Test WebGL2 support
        const gl2 = canvas.getContext('webgl2')
        const webgl2Supported = !!gl2
        
        // Test specific features
        let features = {}
        if (gl) {
          try {
            // Test floating point textures
            const ext = gl.getExtension('OES_texture_float')
            features.floatTextures = !!ext
            
            // Test depth textures
            const depthExt = gl.getExtension('WEBGL_depth_texture')
            features.depthTextures = !!depthExt
            
            // Test max texture size
            const maxTextureSize = gl.getParameter(gl.MAX_TEXTURE_SIZE)
            features.maxTextureSize = maxTextureSize
            
            // Test max vertex attributes
            const maxVertexAttributes = gl.getParameter(gl.MAX_VERTEX_ATTRIBS)
            features.maxVertexAttributes = maxVertexAttributes
            
            // Test max varying vectors
            const maxVaryingVectors = gl.getParameter(gl.MAX_VARYING_VECTORS)
            features.maxVaryingVectors = maxVaryingVectors
          } catch (e) {
            console.log('Error testing WebGL features:', e)
          }
        }
        
        setDiagnostics({
          webgl1Supported,
          webgl2Supported,
          features,
          error: null
        })
      } catch (error) {
        setDiagnostics({
          webgl1Supported: false,
          webgl2Supported: false,
          features: {},
          error: error.message
        })
      }
    }
    
    runDiagnostics()
  }, [])

  return (
    <div style={{ 
      position: 'fixed', 
      bottom: 10, 
      right: 10, 
      background: 'rgba(0,0,0,0.8)', 
      color: 'white', 
      padding: '15px', 
      borderRadius: '5px',
      zIndex: 1000,
      fontSize: '12px',
      maxWidth: '400px',
      maxHeight: '300px',
      overflow: 'auto'
    }}>
      <h4 style={{ margin: '0 0 10px 0', color: '#4cc9f0' }}>WebGL Diagnostics</h4>
      
      {diagnostics.error && (
        <div style={{ color: '#ff6b6b' }}>
          <strong>Error:</strong> {diagnostics.error}
        </div>
      )}
      
      <div>
        <strong>WebGL 1:</strong> 
        <span style={{ color: diagnostics.webgl1Supported ? '#06d6a0' : '#ff6b6b' }}>
          {diagnostics.webgl1Supported ? ' Supported' : ' Not Supported'}
        </span>
      </div>
      
      <div>
        <strong>WebGL 2:</strong> 
        <span style={{ color: diagnostics.webgl2Supported ? '#06d6a0' : '#ff6b6b' }}>
          {diagnostics.webgl2Supported ? ' Supported' : ' Not Supported'}
        </span>
      </div>
      
      {diagnostics.features && Object.keys(diagnostics.features).length > 0 && (
        <div style={{ marginTop: '10px' }}>
          <strong>Features:</strong>
          <div style={{ marginLeft: '10px' }}>
            <div>Float Textures: {diagnostics.features.floatTextures ? 'Yes' : 'No'}</div>
            <div>Depth Textures: {diagnostics.features.depthTextures ? 'Yes' : 'No'}</div>
            <div>Max Texture Size: {diagnostics.features.maxTextureSize || 'N/A'}</div>
            <div>Max Vertex Attributes: {diagnostics.features.maxVertexAttributes || 'N/A'}</div>
            <div>Max Varying Vectors: {diagnostics.features.maxVaryingVectors || 'N/A'}</div>
          </div>
        </div>
      )}
      
      <div style={{ marginTop: '10px', fontSize: '11px', opacity: 0.8 }}>
        Your Intel HD Graphics (Direct3D9Ex vs_3_0 ps_3_0) has limited WebGL support.
        This is expected for older integrated graphics cards.
      </div>
    </div>
  )
}