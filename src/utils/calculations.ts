import { Shape, MomentOfInertiaResult } from '../types/shapes';
import { PI, FORMULAS } from './constants';

// Calculate mass based on shape volume and density
export const calculateMass = (shape: Shape, density: number): number => {
  switch (shape.type) {
    // 3D shapes
    case 'sphere':
      return (4/3) * PI * Math.pow(shape.radius, 3) * density;
    
    case 'cylinder':
      return PI * Math.pow(shape.radius, 2) * shape.height * density;
    
    case 'cube':
      return Math.pow(shape.side, 3) * density;
    
    case 'hollowCylinder':
      const outerVolume = PI * Math.pow(shape.outerRadius, 2) * shape.height;
      const innerVolume = PI * Math.pow(shape.innerRadius, 2) * shape.height;
      return (outerVolume - innerVolume) * density;
    
    // 2D shapes - return area instead of mass
    case 'rectangle':
      return shape.width * shape.height;
    
    case 'circle':
      return PI * Math.pow(shape.radius, 2);
    
    case 'triangle':
      return 0.5 * shape.base * shape.height;
    
    case 'ibeam':
      const flangeArea = 2 * shape.width * shape.flangeThickness;
      const webArea = (shape.height - 2 * shape.flangeThickness) * shape.webThickness;
      return flangeArea + webArea;
    
    default:
      return 0;
  }
};

// Calculate moment of inertia for a given shape
export const calculateMomentOfInertia = (shape: Shape, density: number = 1): MomentOfInertiaResult => {
  let ixx = 0;
  let iyy = 0;
  let izz = 0;
  let ip = 0;
  let formula: any = { ixx: '', iyy: '', ip: '' };
  const is3D = ['sphere', 'cylinder', 'cube', 'hollowCylinder'].includes(shape.type);
  
  switch (shape.type) {
    // 2D Shapes
    case 'rectangle':
      ixx = (shape.width * Math.pow(shape.height, 3)) / 12;
      iyy = (Math.pow(shape.width, 3) * shape.height) / 12;
      ip = ixx + iyy;
      formula = FORMULAS.rectangle;
      break;
      
    case 'circle':
      const r4 = Math.pow(shape.radius, 4);
      ixx = (PI * r4) / 4;
      iyy = (PI * r4) / 4;
      ip = (PI * r4) / 2;
      formula = FORMULAS.circle;
      break;
      
    case 'triangle':
      ixx = (shape.base * Math.pow(shape.height, 3)) / 36;
      iyy = (Math.pow(shape.base, 3) * shape.height) / 36;
      ip = ixx + iyy;
      formula = FORMULAS.triangle;
      break;
      
    case 'ibeam':
      const { height, width, webThickness, flangeThickness } = shape;
      const hMinus2tf = height - 2 * flangeThickness;
      const bMinusTw = width - webThickness;
      
      ixx = (width * Math.pow(height, 3) - bMinusTw * Math.pow(hMinus2tf, 3)) / 12;
      iyy = (2 * flangeThickness * Math.pow(width, 3) + hMinus2tf * Math.pow(webThickness, 3)) / 12;
      ip = ixx + iyy;
      formula = FORMULAS.ibeam;
      break;
      
    // 3D Shapes (Mass Moment of Inertia)
    case 'sphere':
      const massSphere = calculateMass(shape, density);
      ixx = (2/5) * massSphere * Math.pow(shape.radius, 2);
      iyy = (2/5) * massSphere * Math.pow(shape.radius, 2);
      izz = (2/5) * massSphere * Math.pow(shape.radius, 2);
      ip = ixx + iyy;
      formula = {
        ...FORMULAS.sphere,
        izz: FORMULAS.sphere.izz
      };
      break;
      
    case 'cylinder':
      const massCylinder = calculateMass(shape, density);
      const r2Cylinder = Math.pow(shape.radius, 2);
      const h2Cylinder = Math.pow(shape.height, 2);
      
      ixx = (1/4) * massCylinder * r2Cylinder + (1/12) * massCylinder * h2Cylinder;
      iyy = (1/4) * massCylinder * r2Cylinder + (1/12) * massCylinder * h2Cylinder;
      izz = (1/2) * massCylinder * r2Cylinder;
      ip = ixx + iyy;
      formula = {
        ...FORMULAS.cylinder,
        izz: FORMULAS.cylinder.izz
      };
      break;
      
    case 'cube':
      const massCube = calculateMass(shape, density);
      const a2Cube = Math.pow(shape.side, 2);
      
      ixx = (1/6) * massCube * a2Cube;
      iyy = (1/6) * massCube * a2Cube;
      izz = (1/6) * massCube * a2Cube;
      ip = ixx + iyy;
      formula = {
        ...FORMULAS.cube,
        izz: FORMULAS.cube.izz
      };
      break;
      
    case 'hollowCylinder':
      const massHollow = calculateMass(shape, density);
      const r2Outer = Math.pow(shape.outerRadius, 2);
      const r2Inner = Math.pow(shape.innerRadius, 2);
      const h2Hollow = Math.pow(shape.height, 2);
      
      ixx = (1/4) * massHollow * (r2Outer + r2Inner) + (1/12) * massHollow * h2Hollow;
      iyy = (1/4) * massHollow * (r2Outer + r2Inner) + (1/12) * massHollow * h2Hollow;
      izz = (1/2) * massHollow * (r2Outer + r2Inner);
      ip = ixx + iyy;
      formula = {
        ...FORMULAS.hollowCylinder,
        izz: FORMULAS.hollowCylinder.izz
      };
      break;
  }
  
  // Format results with appropriate units
  const unit = is3D ? 'kg·m²' : 'm⁴';
  
  return {
    ixx: parseFloat(ixx.toFixed(6)),
    iyy: parseFloat(iyy.toFixed(6)),
    izz: parseFloat(izz.toFixed(6)),
    ip: parseFloat(ip.toFixed(6)),
    formula: formula as any,
    unit
  };
};

// Calculate area for 2D shapes
export const calculateArea = (shape: Shape): number => {
  switch (shape.type) {
    case 'rectangle':
      return shape.width * shape.height;
    
    case 'circle':
      return PI * Math.pow(shape.radius, 2);
    
    case 'triangle':
      return 0.5 * shape.base * shape.height;
    
    case 'ibeam':
      const flangeArea = 2 * shape.width * shape.flangeThickness;
      const webArea = (shape.height - 2 * shape.flangeThickness) * shape.webThickness;
      return flangeArea + webArea;
    
    default:
      return 0;
  }
};

// Calculate volume for 3D shapes
export const calculateVolume = (shape: Shape): number => {
  switch (shape.type) {
    case 'sphere':
      return (4/3) * PI * Math.pow(shape.radius, 3);
    
    case 'cylinder':
      return PI * Math.pow(shape.radius, 2) * shape.height;
    
    case 'cube':
      return Math.pow(shape.side, 3);
    
    case 'hollowCylinder':
      const outerVolume = PI * Math.pow(shape.outerRadius, 2) * shape.height;
      const innerVolume = PI * Math.pow(shape.innerRadius, 2) * shape.height;
      return outerVolume - innerVolume;
    
    default:
      return 0;
  }
};

// Calculate radius of gyration
export const calculateRadiusOfGyration = (i: number, areaOrMass: number): number => {
  if (areaOrMass === 0) return 0;
  return Math.sqrt(i / areaOrMass);
};

// Apply parallel axis theorem
export const applyParallelAxisTheorem = (iCentroidal: number, areaOrMass: number, distance: number): number => {
  return iCentroidal + areaOrMass * Math.pow(distance, 2);
};

// Format number with appropriate precision
export const formatNumber = (num: number, precision: number = 6): number => {
  return parseFloat(num.toFixed(precision));
};

// Convert units
export const convertUnit = (value: number, fromUnit: string, toUnit: string): number => {
  const conversions: Record<string, number> = {
    'm': 1,
    'cm': 0.01,
    'mm': 0.001,
    'ft': 0.3048,
    'in': 0.0254
  };
  
  if (!conversions[fromUnit] || !conversions[toUnit]) return value;
  
  const meters = value * conversions[fromUnit];
  return meters / conversions[toUnit];
};
