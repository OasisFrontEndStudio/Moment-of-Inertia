import React from 'react';
import { useAppContext } from '../contexts/AppContext';
import { FORMULAS, SHAPE_NAMES } from '../utils/constants';

const FormulaDisplay: React.FC = () => {
  const { state } = useAppContext();
  const { shapeType } = state;
  const formulas = FORMULAS[shapeType];

  // Educational content about moment of inertia
  const educationalContent = {
    introduction: "Moment of inertia, also known as rotational inertia, is a measure of an object's resistance to changes in its rotational motion about an axis. It depends on both the mass distribution of the object and the axis of rotation.",
    areaMoment: "For 2D shapes, we calculate the area moment of inertia (also called the second moment of area), which is important in structural engineering for analyzing bending and torsional stiffness.",
    massMoment: "For 3D shapes, we calculate the mass moment of inertia, which is important in dynamics for analyzing rotational motion and kinetic energy.",
    polarMoment: "The polar moment of inertia (J) is the moment of inertia about an axis perpendicular to the plane of the object. For 2D shapes, it's equal to the sum of the moments of inertia about the x and y axes: J = I_xx + I_yy.",
    parallelAxis: "The parallel axis theorem allows us to calculate the moment of inertia about any axis parallel to the centroidal axis: I = I_cm + A*d² (for area) or I = I_cm + m*d² (for mass), where d is the distance between axes.",
    radiusOfGyration: "The radius of gyration (k) is a measure of how far the mass or area is distributed from the axis of rotation: k = √(I/A) for area or k = √(I/m) for mass."
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-6 mb-6">
      <h3 className="text-xl font-semibold text-gray-800 mb-4">Moment of Inertia</h3>
      
      {/* Introduction */}
      <div className="mb-6">
        <h4 className="text-lg font-medium text-gray-700 mb-2">Introduction</h4>
        <p className="text-gray-600 leading-relaxed">
          {educationalContent.introduction}
        </p>
      </div>
      
      {/* Type-specific explanation */}
      <div className="mb-6">
        <h4 className="text-lg font-medium text-gray-700 mb-2">
          {(['sphere', 'cylinder', 'cube', 'hollowCylinder'].includes(shapeType) 
            ? 'Mass Moment of Inertia' 
            : 'Area Moment of Inertia')}
        </h4>
        <p className="text-gray-600 leading-relaxed">
          {(['sphere', 'cylinder', 'cube', 'hollowCylinder'].includes(shapeType) 
            ? educationalContent.massMoment 
            : educationalContent.areaMoment)}
        </p>
      </div>
      
      {/* Formulas for selected shape */}
      <div className="mb-6">
        <h4 className="text-lg font-medium text-gray-700 mb-3">
          Formulas for {SHAPE_NAMES[shapeType]}
        </h4>
        
        <div className="bg-gray-50 p-4 rounded-lg space-y-3">
          <div className="flex flex-col">
            <span className="text-sm font-medium text-gray-700 mb-1">About x-axis (I<sub>xx</sub>):</span>
            <span className="text-lg font-mono text-blue-600">{formulas.ixx}</span>
          </div>
          
          <div className="flex flex-col">
            <span className="text-sm font-medium text-gray-700 mb-1">About y-axis (I<sub>yy</sub>):</span>
            <span className="text-lg font-mono text-blue-600">{formulas.iyy}</span>
          </div>
          
          {(formulas as any).izz && (
            <div className="flex flex-col">
              <span className="text-sm font-medium text-gray-700 mb-1">About z-axis (I<sub>zz</sub>):</span>
              <span className="text-lg font-mono text-blue-600">{(formulas as any).izz}</span>
            </div>
          )}
          
          <div className="flex flex-col">
            <span className="text-sm font-medium text-gray-700 mb-1">Polar moment of inertia (I<sub>p</sub>):</span>
            <span className="text-lg font-mono text-blue-600">{formulas.ip}</span>
          </div>
        </div>
      </div>
      
      {/* Additional concepts */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <h4 className="text-lg font-medium text-gray-700 mb-2">Polar Moment of Inertia</h4>
          <p className="text-gray-600 leading-relaxed">
            {educationalContent.polarMoment}
          </p>
        </div>
        
        <div>
          <h4 className="text-lg font-medium text-gray-700 mb-2">Parallel Axis Theorem</h4>
          <p className="text-gray-600 leading-relaxed">
            {educationalContent.parallelAxis}
          </p>
        </div>
        
        <div>
          <h4 className="text-lg font-medium text-gray-700 mb-2">Radius of Gyration</h4>
          <p className="text-gray-600 leading-relaxed">
            {educationalContent.radiusOfGyration}
          </p>
        </div>
      </div>
      
      {/* Units explanation */}
      <div className="mt-6 p-4 bg-blue-50 rounded-lg">
        <h4 className="text-lg font-medium text-blue-700 mb-2">Units</h4>
        <ul className="list-disc list-inside text-gray-600 space-y-1">
          <li>Area Moment of Inertia: m⁴ (or mm⁴, cm⁴)</li>
          <li>Mass Moment of Inertia: kg·m² (or slug·ft²)</li>
          <li>Polar Moment of Inertia: m⁴ (for area) or kg·m² (for mass)</li>
          <li>Radius of Gyration: m (or mm, cm, ft)</li>
        </ul>
      </div>
    </div>
  );
};

export default FormulaDisplay;