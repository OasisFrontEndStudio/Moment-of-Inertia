import React from 'react';
import { useAppContext } from '../contexts/AppContext';
import { SHAPE_DIMENSIONS } from '../utils/constants';

const DimensionControls: React.FC = () => {
  const { state, dispatch } = useAppContext();
  const dimensions = SHAPE_DIMENSIONS[state.shapeType];

  const handleDimensionChange = (name: string, value: number) => {
    dispatch({ type: 'UPDATE_DIMENSION', payload: { name, value } });
  };

  const handleSliderChange = (name: string, e: React.ChangeEvent<HTMLInputElement>) => {
    const value = parseFloat(e.target.value);
    handleDimensionChange(name, value);
  };

  const handleInputChange = (name: string, e: React.ChangeEvent<HTMLInputElement>) => {
    const value = parseFloat(e.target.value) || 0;
    handleDimensionChange(name, value);
  };

  return (
    <div className="mb-6">
      <h3 className="text-lg font-semibold text-gray-800 mb-4">Dimensions</h3>
      <div className="space-y-4">
        {dimensions.map((dim) => {
          // Get current value from shape
          const currentValue = (state.shape as any)[dim.name] || dim.value;
          
          return (
            <div key={dim.name} className="space-y-2">
              <div className="flex justify-between items-center">
                <label htmlFor={`dimension-${dim.name}`} className="text-sm font-medium text-gray-700">
                  {dim.name.charAt(0).toUpperCase() + dim.name.slice(1)}
                </label>
                <div className="flex items-center space-x-2">
                  <input
                    type="number"
                    id={`dimension-${dim.name}`}
                    min={dim.min}
                    max={dim.max}
                    step={dim.step}
                    value={currentValue}
                    onChange={(e) => handleInputChange(dim.name, e)}
                    className="w-24 px-3 py-1 border border-gray-300 rounded-md shadow-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-right text-sm"
                  />
                  <span className="text-sm text-gray-500">{dim.unit}</span>
                </div>
              </div>
              <input
                type="range"
                min={dim.min}
                max={dim.max}
                step={dim.step}
                value={currentValue}
                onChange={(e) => handleSliderChange(dim.name, e)}
                className="w-full"
              />
              <div className="flex justify-between text-xs text-gray-500">
                <span>{dim.min} {dim.unit}</span>
                <span>{dim.max} {dim.unit}</span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default DimensionControls;