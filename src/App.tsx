import React from 'react';
import { AppProvider } from './contexts/AppContext';
import ShapeSelector from './components/ShapeSelector';
import DimensionControls from './components/DimensionControls';
import Visualization2D from './components/Visualization2D';
import Visualization3D from './components/Visualization3D';
import ResultsPanel from './components/ResultsPanel';
import FormulaDisplay from './components/FormulaDisplay';
import './index.css';

const App: React.FC = () => {
  return (
    <AppProvider>
      <div className="min-h-screen bg-gray-50">
        {/* Header */}
        <header className="bg-white shadow-sm">
          <div className="container mx-auto px-4 py-6">
            <h1 className="text-3xl font-bold text-gray-800 text-center">
              Moment of Inertia Visualizer
            </h1>
            <p className="text-gray-600 text-center mt-2">
              Interactive visualization of moments of inertia for various geometric shapes
            </p>
          </div>
        </header>

        {/* Main content */}
        <main className="container mx-auto px-4 py-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Left sidebar - Controls */}
            <div className="lg:col-span-1 space-y-6">
              <div className="bg-white rounded-lg shadow-md p-6">
                <h2 className="text-xl font-semibold text-gray-800 mb-4">Controls</h2>
                <ShapeSelector />
                <DimensionControls />
              </div>
            </div>

            {/* Right content - Visualizations and Results */}
            <div className="lg:col-span-2 space-y-6">
              {/* Visualizations */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Visualization2D />
                <Visualization3D />
              </div>

              {/* Results and Formula Display */}
              <ResultsPanel />
              <FormulaDisplay />
            </div>
          </div>
        </main>

        {/* Footer */}
        <footer className="bg-white shadow-inner mt-12 py-6">
          <div className="container mx-auto px-4 text-center">
            <p className="text-gray-600 text-sm">
              © 2026 Moment of Inertia Visualizer | Created with React, TypeScript, Three.js, and Tailwind CSS
            </p>
          </div>
        </footer>
      </div>
    </AppProvider>
  );
};

export default App;