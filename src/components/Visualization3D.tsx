import React, { useRef } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import { AxesHelper, GridHelper } from 'three';
import { useAppContext } from '../contexts/AppContext';

interface Visualization3DProps {
  width?: number;
  height?: number;
}

const Visualization3D: React.FC<Visualization3DProps> = ({ width = 600, height = 400 }) => {
  const { state } = useAppContext();
  const { shape } = state;

  // Shape component that renders different 3D geometries based on shape type
  const Shape3D: React.FC = () => {
    const meshRef = useRef<any>(null);

    // Calculate appropriate scale for different shapes
    const getScale = () => {
      switch (shape.type) {
        case 'sphere':
          return [shape.radius, shape.radius, shape.radius] as [number, number, number];
        case 'cylinder':
          return [shape.radius, shape.height / 2, shape.radius] as [number, number, number];
        case 'hollowCylinder':
          return [shape.outerRadius, shape.height / 2, shape.outerRadius] as [number, number, number];
        case 'cube':
          return [shape.side / 2, shape.side / 2, shape.side / 2] as [number, number, number];
        default:
          return [1, 1, 1] as [number, number, number];
      }
    };

    const scale = getScale();

    return (
      <group>
        <ambientLight intensity={0.5} />
        <directionalLight position={[5, 5, 5]} intensity={1} castShadow />
        
        <primitive object={new AxesHelper(2)} />
        <primitive object={new GridHelper(10, 10, '#e2e8f0', '#cbd5e1')} />
        
        {/* Render different geometries based on shape type */}
        {shape.type === 'sphere' && (
          <mesh ref={meshRef} castShadow receiveShadow scale={scale}>
            <sphereGeometry args={[1, 32, 32]} />
            <meshStandardMaterial color="#3b82f6" opacity={0.8} transparent />
          </mesh>
        )}
        
        {shape.type === 'cylinder' && (
          <mesh ref={meshRef} castShadow receiveShadow scale={scale}>
            <cylinderGeometry args={[1, 1, 2, 32]} />
            <meshStandardMaterial color="#3b82f6" opacity={0.8} transparent />
          </mesh>
        )}
        
        {shape.type === 'cube' && (
          <mesh ref={meshRef} castShadow receiveShadow scale={scale}>
            <boxGeometry args={[2, 2, 2]} />
            <meshStandardMaterial color="#3b82f6" opacity={0.8} transparent />
          </mesh>
        )}
        
        {shape.type === 'hollowCylinder' && (
          <group>
            {/* Outer cylinder */}
            <mesh castShadow receiveShadow scale={[shape.outerRadius, shape.height / 2, shape.outerRadius]}>
              <cylinderGeometry args={[1, 1, 2, 32]} />
              <meshStandardMaterial color="#3b82f6" opacity={0.8} transparent />
            </mesh>
            {/* Inner cylinder (subtracted to create hollow effect) */}
            <mesh castShadow receiveShadow scale={[shape.innerRadius, shape.height / 2, shape.innerRadius]}>
              <cylinderGeometry args={[1, 1, 2, 32]} />
              <meshStandardMaterial color="#f8fafc" opacity={1} side={2} />
            </mesh>
          </group>
        )}
      </group>
    );
  };

  // Only render 3D visualization for 3D shapes
  const is3DShape = ['sphere', 'cylinder', 'cube', 'hollowCylinder'].includes(shape.type);

  return (
    <div className="bg-white rounded-lg shadow-md p-4 mb-6">
      <h3 className="text-lg font-semibold text-gray-800 mb-4">3D Visualization</h3>
      {is3DShape ? (
        <Canvas
          style={{ width, height }}
          camera={{ position: [3, 3, 3], fov: 50 }}
          shadows
        >
          <color attach="background" args={['#f8fafc']} />
          <Shape3D />
          <OrbitControls
            enableDamping
            dampingFactor={0.05}
            enableZoom={true}
            enablePan={true}
            minDistance={1}
            maxDistance={10}
          />
        </Canvas>
      ) : (
        <div className="flex items-center justify-center h-[400px] border border-dashed border-gray-300 rounded-lg bg-gray-50">
          <p className="text-gray-500">3D visualization is only available for 3D shapes.</p>
        </div>
      )}
    </div>
  );
};

export default Visualization3D;