// Shape types
export type ShapeType = 
  | 'rectangle' 
  | 'circle' 
  | 'triangle' 
  | 'ibeam' 
  | 'sphere' 
  | 'cylinder' 
  | 'cube' 
  | 'hollowCylinder';

export type ShapeDimension = {
  name: string;
  value: number;
  min: number;
  max: number;
  step: number;
  unit: string;
};

// 2D Shapes
export interface Rectangle {
  type: 'rectangle';
  width: number;
  height: number;
}

export interface Circle {
  type: 'circle';
  radius: number;
}

export interface Triangle {
  type: 'triangle';
  base: number;
  height: number;
}

export interface IBeam {
  type: 'ibeam';
  height: number;
  width: number;
  webThickness: number;
  flangeThickness: number;
}

// 3D Shapes
export interface Sphere {
  type: 'sphere';
  radius: number;
}

export interface Cylinder {
  type: 'cylinder';
  radius: number;
  height: number;
}

export interface Cube {
  type: 'cube';
  side: number;
}

export interface HollowCylinder {
  type: 'hollowCylinder';
  outerRadius: number;
  innerRadius: number;
  height: number;
}

// Union type for all shapes
export type Shape = 
  | Rectangle 
  | Circle 
  | Triangle 
  | IBeam 
  | Sphere 
  | Cylinder 
  | Cube 
  | HollowCylinder;

// Axis types
export type AxisType = 
  | 'x' 
  | 'y' 
  | 'z' 
  | 'polar' 
  | 'diameter' 
  | 'centroidal';

// Calculation results
export interface MomentOfInertiaResult {
  ixx: number; // Moment of inertia about x-axis
  iyy: number; // Moment of inertia about y-axis
  izz: number; // Moment of inertia about z-axis (for 3D shapes)
  ip: number;  // Polar moment of inertia
  formula: {
    ixx: string;
    iyy: string;
    izz?: string;
    ip: string;
  };
  unit: string;
}

// Material properties
export interface Material {
  name: string;
  density: number; // kg/m³
  description: string;
}

// App state
export interface AppState {
  shape: Shape;
  shapeType: ShapeType;
  axis: AxisType;
  material: Material;
  density: number;
  results: MomentOfInertiaResult;
}

// Action types for context
export type AppAction = 
  | { type: 'SET_SHAPE_TYPE'; payload: ShapeType }
  | { type: 'UPDATE_DIMENSION'; payload: { name: string; value: number } }
  | { type: 'SET_AXIS'; payload: AxisType }
  | { type: 'SET_MATERIAL'; payload: Material }
  | { type: 'SET_DENSITY'; payload: number }
  | { type: 'UPDATE_RESULTS'; payload: MomentOfInertiaResult };

// Visualization settings
export interface VisualizationSettings {
  showGrid: boolean;
  showAxes: boolean;
  showDimensions: boolean;
  showLabels: boolean;
  colorScheme: 'default' | 'heatmap' | 'monochrome';
  viewAngle: {
    x: number;
    y: number;
    z: number;
  };
}