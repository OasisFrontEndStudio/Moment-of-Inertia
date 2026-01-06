import { Material, Shape } from '../types/shapes';

// Default materials export
export const DEFAULT_MATERIALS: Material[] = [
  {
    name: 'Steel',
    density: 7850,
    description: 'Common structural steel'
  },
  {
    name: 'Aluminum',
    density: 2700,
    description: 'Lightweight metal alloy'
  },
  {
    name: 'Copper',
    density: 8960,
    description: 'High conductivity metal'
  },
  {
    name: 'Wood',
    density: 700,
    description: 'Natural structural material'
  },
  {
    name: 'Concrete',
    density: 2400,
    description: 'Common construction material'
  },
  {
    name: 'Plastic',
    density: 1000,
    description: 'Lightweight synthetic material'
  }
];

// Default material
export const DEFAULT_MATERIAL: Material = DEFAULT_MATERIALS[0];

// Default shapes with initial dimensions
export const DEFAULT_SHAPES: Record<string, Shape> = {
  rectangle: {
    type: 'rectangle',
    width: 1.0,
    height: 2.0
  },
  circle: {
    type: 'circle',
    radius: 0.5
  },
  triangle: {
    type: 'triangle',
    base: 1.0,
    height: 1.0
  },
  ibeam: {
    type: 'ibeam',
    height: 0.3,
    width: 0.2,
    webThickness: 0.01,
    flangeThickness: 0.015
  },
  sphere: {
    type: 'sphere',
    radius: 0.5
  },
  cylinder: {
    type: 'cylinder',
    radius: 0.5,
    height: 1.0
  },
  cube: {
    type: 'cube',
    side: 1.0
  },
  hollowCylinder: {
    type: 'hollowCylinder',
    outerRadius: 0.5,
    innerRadius: 0.3,
    height: 1.0
  }
};

// Shape dimension configurations
export const SHAPE_DIMENSIONS = {
  rectangle: [
    { name: 'width', value: 1.0, min: 0.1, max: 5.0, step: 0.1, unit: 'm' },
    { name: 'height', value: 2.0, min: 0.1, max: 5.0, step: 0.1, unit: 'm' }
  ],
  circle: [
    { name: 'radius', value: 0.5, min: 0.1, max: 3.0, step: 0.05, unit: 'm' }
  ],
  triangle: [
    { name: 'base', value: 1.0, min: 0.1, max: 5.0, step: 0.1, unit: 'm' },
    { name: 'height', value: 1.0, min: 0.1, max: 5.0, step: 0.1, unit: 'm' }
  ],
  ibeam: [
    { name: 'height', value: 0.3, min: 0.1, max: 2.0, step: 0.05, unit: 'm' },
    { name: 'width', value: 0.2, min: 0.1, max: 1.0, step: 0.05, unit: 'm' },
    { name: 'webThickness', value: 0.01, min: 0.001, max: 0.1, step: 0.001, unit: 'm' },
    { name: 'flangeThickness', value: 0.015, min: 0.001, max: 0.1, step: 0.001, unit: 'm' }
  ],
  sphere: [
    { name: 'radius', value: 0.5, min: 0.1, max: 3.0, step: 0.05, unit: 'm' }
  ],
  cylinder: [
    { name: 'radius', value: 0.5, min: 0.1, max: 3.0, step: 0.05, unit: 'm' },
    { name: 'height', value: 1.0, min: 0.1, max: 5.0, step: 0.1, unit: 'm' }
  ],
  cube: [
    { name: 'side', value: 1.0, min: 0.1, max: 3.0, step: 0.1, unit: 'm' }
  ],
  hollowCylinder: [
    { name: 'outerRadius', value: 0.5, min: 0.2, max: 3.0, step: 0.05, unit: 'm' },
    { name: 'innerRadius', value: 0.3, min: 0.1, max: 2.9, step: 0.05, unit: 'm' },
    { name: 'height', value: 1.0, min: 0.1, max: 5.0, step: 0.1, unit: 'm' }
  ]
};

// Unit conversion factors
export const UNIT_CONVERSIONS = {
  'm': 1,
  'cm': 0.01,
  'mm': 0.001,
  'ft': 0.3048,
  'in': 0.0254
};

// Color schemes for visualizations
export const COLOR_SCHEMES = {
  default: {
    shape: '#3b82f6',
    axis: '#ef4444',
    grid: '#e2e8f0',
    text: '#1f2937'
  },
  heatmap: {
    low: '#3b82f6',
    medium: '#f59e0b',
    high: '#ef4444'
  },
  monochrome: {
    shape: '#6b7280',
    axis: '#374151',
    grid: '#d1d5db',
    text: '#111827'
  }
};

// Default visualization settings
export const DEFAULT_VISUALIZATION_SETTINGS = {
  showGrid: true,
  showAxes: true,
  showDimensions: true,
  showLabels: true,
  colorScheme: 'default' as const,
  viewAngle: {
    x: 45,
    y: 45,
    z: 0
  }
};

// Constants for calculations
export const PI = Math.PI;
export const GRAVITY = 9.81; // m/s²

// Formula templates for display
export const FORMULAS = {
  rectangle: {
    ixx: 'I_xx = (b * h³) / 12',
    iyy: 'I_yy = (b³ * h) / 12',
    ip: 'I_p = I_xx + I_yy'
  },
  circle: {
    ixx: 'I_xx = (π * r⁴) / 4',
    iyy: 'I_yy = (π * r⁴) / 4',
    ip: 'I_p = (π * r⁴) / 2'
  },
  triangle: {
    ixx: 'I_xx = (b * h³) / 36',
    iyy: 'I_yy = (b³ * h) / 36',
    ip: 'I_p = I_xx + I_yy'
  },
  ibeam: {
    ixx: 'I_xx = (B * H³ - (B - t_w) * (H - 2t_f)³) / 12',
    iyy: 'I_yy = (2 * t_f * B³ + (H - 2t_f) * t_w³) / 12',
    ip: 'I_p = I_xx + I_yy'
  },
  sphere: {
    ixx: 'I_xx = (2/5) * m * r²',
    iyy: 'I_yy = (2/5) * m * r²',
    izz: 'I_zz = (2/5) * m * r²',
    ip: 'I_p = I_xx + I_yy'
  },
  cylinder: {
    ixx: 'I_xx = (1/4) * m * r² + (1/12) * m * h²',
    iyy: 'I_yy = (1/4) * m * r² + (1/12) * m * h²',
    izz: 'I_zz = (1/2) * m * r²',
    ip: 'I_p = I_xx + I_yy'
  },
  cube: {
    ixx: 'I_xx = (1/6) * m * a²',
    iyy: 'I_yy = (1/6) * m * a²',
    izz: 'I_zz = (1/6) * m * a²',
    ip: 'I_p = I_xx + I_yy'
  },
  hollowCylinder: {
    ixx: 'I_xx = (1/4) * m * (R² + r²) + (1/12) * m * h²',
    iyy: 'I_yy = (1/4) * m * (R² + r²) + (1/12) * m * h²',
    izz: 'I_zz = (1/2) * m * (R² + r²)',
    ip: 'I_p = I_xx + I_yy'
  }
};

// Axis labels for display
export const AXIS_LABELS: Record<string, string> = {
  x: 'X-axis',
  y: 'Y-axis',
  z: 'Z-axis',
  polar: 'Polar',
  diameter: 'Diameter',
  centroidal: 'Centroidal'
};

// Shape names for display
export const SHAPE_NAMES: Record<string, string> = {
  rectangle: 'Rectangle',
  circle: 'Circle',
  triangle: 'Triangle',
  ibeam: 'I-beam',
  sphere: 'Sphere',
  cylinder: 'Cylinder',
  cube: 'Cube',
  hollowCylinder: 'Hollow Cylinder'
};
