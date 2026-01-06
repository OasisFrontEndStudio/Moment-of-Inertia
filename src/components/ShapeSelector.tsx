import React from 'react';
import { useAppContext } from '../contexts/AppContext';
import { SHAPE_NAMES } from '../utils/constants';

const ShapeSelector: React.FC = () => {
  const { state, dispatch } = useAppContext();

  const handleShapeChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    dispatch({ type: 'SET_SHAPE_TYPE', payload: e.target.value as any });
  };

  return (
    <div className="mb-6">
      <label htmlFor="shape-selector" className="block text-sm font-medium text-gray-700 mb-2">
        Select Shape
      </label>
      <select
        id="shape-selector"
        value={state.shapeType}
        onChange={handleShapeChange}
        className="w-full px-4 py-2 border border-gray-300 rounded-lg shadow-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors duration-200 bg-white"
      >
        {/* 2D Shapes */}
        <optgroup label="2D Shapes">
          {(['rectangle', 'circle', 'triangle', 'ibeam'] as const).map((shapeType) => (
            <option key={shapeType} value={shapeType}>
              {SHAPE_NAMES[shapeType]}
            </option>
          ))}
        </optgroup>
        
        {/* 3D Shapes */}
        <optgroup label="3D Shapes">
          {(['sphere', 'cylinder', 'cube', 'hollowCylinder'] as const).map((shapeType) => (
            <option key={shapeType} value={shapeType}>
              {SHAPE_NAMES[shapeType]}
            </option>
          ))}
        </optgroup>
      </select>
    </div>
  );
};

export default ShapeSelector;