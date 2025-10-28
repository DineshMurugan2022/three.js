# Interactive 3D Portfolio with Three.js

A creative portfolio website built with Three.js featuring advanced 3D graphics, custom shaders, and interactive elements.

## Features

### 🌊 Water Simulation
- Realistic dynamic water surface with custom shaders
- Wave animations with reflections and refractions
- Caustics effects for underwater lighting

### ✨ Custom Shaders
- Physically Based Rendering (PBR) materials
- Bloom effects for glowing elements
- Depth of field for cinematic focus
- Chromatic aberration for stylistic effects

### 🌌 GPU Particles
- 30,000+ particle galaxy simulation
- Additive blending for light effects
- Spiral arm formation with animated movement

### 🌫️ Volumetric Effects
- Realistic fog and cloud rendering
- Animated wind effects
- Light scattering simulation

### 🎮 Interactive 3D Games
- Interactive geometry with hover effects
- Physics-based animations
- Custom navigation system

### 🎨 Advanced Visual Effects
- Post-processing pipeline with multiple effects
- Environment mapping and reflections
- Dynamic lighting with real-time shadows

## Technologies Used

- **Three.js** - 3D graphics library
- **React Three Fiber** - React renderer for Three.js
- **React Three Drei** - Useful helpers for React Three Fiber
- **React Three Postprocessing** - Post-processing effects
- **Vite** - Fast build tool and development server
- **GLSL** - Custom shader programming

## Getting Started

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Installation

```bash
# Clone the repository
git clone <repository-url>

# Navigate to the project directory
cd portfolio-3d

# Install dependencies
npm install
```

### Development

```bash
# Start the development server
npm run dev
```

The application will be available at `http://localhost:3000`

### Building for Production

```bash
# Build the project
npm run build
```

## Project Structure

```
src/
├── components/
│   ├── Scene.jsx          # Main 3D scene
│   ├── WaterSurface.jsx   # Water simulation with shaders
│   ├── GalaxyParticles.jsx # GPU particle system
│   ├── VolumetricFog.jsx  # Fog and cloud effects
│   ├── InteractiveGame.jsx # Interactive 3D elements
│   ├── PostProcessing.jsx # Visual effects pipeline
│   ├── PBRMaterial.jsx    # Physically based rendering
│   ├── Navigation.jsx     # UI navigation
│   ├── ContactForm.jsx    # Contact form component
│   ├── PortfolioShowcase.jsx # Project showcase
│   └── SkillsVisualization.jsx # Skills display
├── App.jsx                # Main application component
└── main.jsx              # Entry point
```

## Customization

### Water Effects
Adjust water parameters in `WaterSurface.jsx`:
- `waveSpeed` - Speed of wave animation
- `waveHeight` - Height of waves
- `waveFrequency` - Frequency of waves
- `causticsIntensity` - Intensity of caustics effect

### Galaxy Particles
Modify particle properties in `GalaxyParticles.jsx`:
- `count` - Number of particles
- `size` - Base particle size
- Color gradients in the particle generation loop

### Post-Processing
Tweak effects in `PostProcessing.jsx`:
- Bloom intensity and threshold
- Depth of field focus distance
- Vignette darkness and offset

## Performance Optimization

- Particle count reduced to 30,000 for better performance
- Efficient shader implementations
- Geometry instancing where possible
- Texture compression for environment maps

## Browser Support

- Modern browsers with WebGL2 support
- Chrome, Firefox, Safari, Edge (latest versions)

## Deployment

### Vercel (Recommended)

1. Go to [vercel.com](https://vercel.com)
2. Sign in or create an account
3. Click "New Project"
4. Import your GitHub repository (https://github.com/DineshMurugan2022/three.js)
5. Vercel will automatically detect the project settings:
   - Framework: Vite
   - Build command: `npm run build`
   - Output directory: `dist`
6. Click "Deploy" and wait for the build to complete

The project includes configuration files (`vercel.json`) to handle client-side routing and refresh issues.

### GitHub Pages

The project also includes files to support GitHub Pages deployment with proper routing handling.

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Acknowledgments

- [Three.js](https://threejs.org/) for the amazing 3D library
- [React Three Fiber](https://docs.pmnd.rs/react-three-fiber) for the React renderer
- [Drei](https://github.com/pmndrs/drei) for useful helpers
- [React Postprocessing](https://github.com/pmndrs/react-postprocessing) for effects