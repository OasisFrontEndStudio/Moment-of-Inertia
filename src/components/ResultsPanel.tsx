import React from 'react';
import { useAppContext } from '../contexts/AppContext';
import { calculateArea, calculateVolume, calculateMass, calculateRadiusOfGyration } from '../utils/calculations';

const ResultsPanel: React.FC = () => {
  const { state } = useAppContext();
  const { shape, results, density } = state;
  
  // Calculate additional properties
  const is3D = ['sphere', 'cylinder', 'cube', 'hollowCylinder'].includes(shape.type);
  const areaOrVolume = is3D ? calculateVolume(shape) : calculateArea(shape);
  const massOrArea = is3D ? calculateMass(shape, density) : calculateArea(shape);
  
  // Calculate radius of gyration
  const kxx = calculateRadiusOfGyration(results.ixx, massOrArea);
  const kyy = calculateRadiusOfGyration(results.iyy, massOrArea);
  const kzz = calculateRadiusOfGyration(results.izz, massOrArea);
  const kp = calculateRadiusOfGyration(results.ip, massOrArea);

  return (
    <div className="bg-white rounded-lg shadow-md p-6 mb-6">
      <h3 className="text-xl font-semibold text-gray-800 mb-4">Results</h3>
      
      {/* Basic properties */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
        <div className="bg-gray-50 p-4 rounded-lg">
          <h4 className="text-sm font-medium text-gray-600 mb-2">{is3D ? 'Volume' : 'Area'}</h4>
          <p className="text-2xl font-bold text-blue-600">
            {areaOrVolume.toFixed(4)} {is3D ? 'm³' : 'm²'}
          </p>
        </div>
        
        <div className="bg-gray-50 p-4 rounded-lg">
          <h4 className="text-sm font-medium text-gray-600 mb-2">{is3D ? 'Mass' : 'Area'}</h4>
          <p className="text-2xl font-bold text-blue-600">
            {massOrArea.toFixed(4)} {is3D ? 'kg' : 'm²'}
          </p>
        </div>
      </div>
      
      {/* Moment of Inertia results */}
      <div className="space-y-4">
        <h4 className="text-lg font-medium text-gray-700">Moment of Inertia</h4>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-gray-50 p-4 rounded-lg">
            <div className="flex justify-between items-center mb-1">
              <span className="text-sm text-gray-600">I<sub>xx</sub></span>
              <span className="text-xs text-gray-500">(about x-axis)</span>
            </div>
            <p className="text-2xl font-bold text-blue-600">
              {results.ixx.toExponential(4)} {results.unit}
            </p>
            <div className="mt-2">
              <span className="text-xs text-gray-500">Radius of gyration: {kxx.toFixed(4)} m</span>
            </div>
          </div>
          
          <div className="bg-gray-50 p-4 rounded-lg">
            <div className="flex justify-between items-center mb-1">
              <span className="text-sm text-gray-600">I<sub>yy</sub></span>
              <span className="text-xs text-gray-500">(about y-axis)</span>
            </div>
            <p className="text-2xl font-bold text-blue-600">
              {results.iyy.toExponential(4)} {results.unit}
            </p>
            <div className="mt-2">
              <span className="text-xs text-gray-500">Radius of gyration: {kyy.toFixed(4)} m</span>
            </div>
          </div>
          
          {/* Show Izz only for 3D shapes */}
          {is3D && (
            <div className="bg-gray-50 p-4 rounded-lg">
              <div className="flex justify-between items-center mb-1">
                <span className="text-sm text-gray-600">I<sub>zz</sub></span>
                <span className="text-xs text-gray-500">(about z-axis)</span>
              </div>
              <p className="text-2xl font-bold text-blue-600">
                {results.izz.toExponential(4)} {results.unit}
              </p>
              <div className="mt-2">
                <span className="text-xs text-gray-500">Radius of gyration: {kzz.toFixed(4)} m</span>
              </div>
            </div>
          )}
          
          <div className="bg-gray-50 p-4 rounded-lg">
            <div className="flex justify-between items-center mb-1">
              <span className="text-sm text-gray-600">I<sub>p</sub></span>
              <span className="text-xs text-gray-500">(polar)</span>
            </div>
            <p className="text-2xl font-bold text-blue-600">
              {results.ip.toExponential(4)} {results.unit}
            </p>
            <div className="mt-2">
              <span className="text-xs text-gray-500">Radius of gyration: {kp.toFixed(4)} m</span>
            </div>
          </div>
        </div>
      </div>
      
      {/* Formula used */}
      <div className="mt-6">
        <h4 className="text-lg font-medium text-gray-700 mb-3">Formula Used</h4>
        <div className="bg-gray-50 p-4 rounded-lg space-y-2">
          <div className="flex items-center">
            <span className="text-sm font-mono text-gray-700 mr-2">I<sub>xx</sub>:</span>
            <span className="text-sm text-gray-600">{results.formula.ixx}</span>
          </div>
          <div className="flex items-center">
            <span className="text-sm font-mono text-gray-700 mr-2">I<sub>yy</sub>:</span>
            <span className="text-sm text-gray-600">{results.formula.iyy}</span>
          </div>
          {results.formula.izz && (
            <div className="flex items-center">
              <span className="text-sm font-mono text-gray-700 mr-2">I<sub>zz</sub>:</span>
              <span className="text-sm text-gray-600">{results.formula.izz}</span>
            </div>
          )}
          <div className="flex items-center">
            <span className="text-sm font-mono text-gray-700 mr-2">I<sub>p</sub>:</span>
            <span className="text-sm text-gray-600">{results.formula.ip}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ResultsPanel;