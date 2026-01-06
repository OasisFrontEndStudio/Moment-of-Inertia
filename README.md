# Moment of Inertia Visualizer

An interactive web application for visualizing moments of inertia of various geometric shapes, built with React, TypeScript, and Three.js.

## Features

### Shape Library
- **2D Shapes**: Rectangle, Circle, Triangle, I-beam
- **3D Shapes**: Sphere, Cylinder, Cube, Hollow Cylinder

### Interactive Controls
- Select shape type from dropdown menu
- Adjust dimensions via sliders and input fields
- Real-time updates as dimensions change
- Toggle between 2D and 3D views

### Calculations
- **Area Moment of Inertia** for 2D shapes
- **Mass Moment of Inertia** for 3D shapes
- **Polar Moment of Inertia** calculations
- **Radius of Gyration** for each axis
- **Area/Volume** and **Mass** properties

### Visualizations
- **2D Canvas Rendering**: Shows shape, axes, grid, and moment of inertia ellipse
- **3D Three.js Rendering**: Interactive 3D model with orbit controls, lighting, and shadows
- Color-coded density plots for moment of inertia distribution
- Dimension annotations

### Educational Content
- Formula display for each shape
- Explanation of moment of inertia concepts
- Parallel Axis Theorem explanation
- Units and terminology clarification

## Technology Stack

- **Frontend Framework**: React 18 with TypeScript
- **Build Tool**: Vite
- **Styling**: Tailwind CSS
- **3D Rendering**: Three.js with react-three-fiber
- **UI Components**: @react-three/drei
- **Math Library**: Math.js
- **State Management**: React Context API

## Getting Started

### Prerequisites
- Node.js 16+ and npm

### Installation

1. Clone the repository
   ```bash
   git clone https://github.com/zbbsdsb/moment-of-inertia-visualizer.git
   cd moment-of-inertia-visualizer
   ```

2. Install dependencies
   ```bash
   npm install
   ```

3. Start the development server
   ```bash
   npm run dev
   ```

4. Open your browser and navigate to `http://localhost:5173`

### Building for Production

```bash
npm run build
```

The production build will be generated in the `dist` directory.

## Usage

1. **Select a Shape**: Choose from the dropdown menu in the Controls panel
2. **Adjust Dimensions**: Use sliders or input fields to modify shape dimensions
3. **View Results**: The Results panel displays calculated moment of inertia values
4. **Explore Visualizations**: Interact with the 2D and 3D visualizations
5. **Learn Concepts**: Refer to the Formula Display section for educational content

## Project Structure

```
src/
├── components/          # React components
│   ├── ShapeSelector.tsx       # Shape type selection
│   ├── DimensionControls.tsx   # Dimension adjustment
│   ├── Visualization2D.tsx     # 2D canvas rendering
│   ├── Visualization3D.tsx     # 3D Three.js rendering
│   ├── ResultsPanel.tsx        # Calculation results
│   └── FormulaDisplay.tsx      # Educational content
├── contexts/           # React Context for state management
│   └── AppContext.tsx          # Global state
├── types/              # TypeScript interfaces
│   └── shapes.ts               # Shape and calculation types
├── utils/              # Utility functions
│   ├── calculations.ts         # Moment of inertia formulas
│   ├── constants.ts            # Default values and configurations
│   └── helpers.ts              # Helper functions
├── App.tsx            # Main application component
├── main.tsx           # Application entry point
└── index.css          # Global styles
```

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Author

- **zbbsdsb**

## Acknowledgments

- Inspired by physics and engineering educational resources
- Built with modern web technologies for optimal performance and user experience
- Designed for students, educators, and engineers working with rotational mechanics
