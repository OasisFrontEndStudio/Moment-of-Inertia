import React, { useRef, useEffect } from 'react';
import { useAppContext } from '../contexts/AppContext';
import { COLOR_SCHEMES } from '../utils/constants';
import { Shape } from '../types/shapes';

interface Visualization2DProps {
  width?: number;
  height?: number;
}

const Visualization2D: React.FC<Visualization2DProps> = ({ width = 600, height = 400 }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { state } = useAppContext();
  const { shape, axis, results } = state;
  const colors = COLOR_SCHEMES.default;

  // Calculate scale factor to fit shape in canvas
  const calculateScale = (shape: Shape): number => {
    const maxDimension = 250; // Maximum dimension in pixels
    
    switch (shape.type) {
      case 'rectangle':
        return Math.min(maxDimension / shape.width, maxDimension / shape.height);
      case 'circle':
        return maxDimension / (shape.radius * 2);
      case 'triangle':
        return Math.min(maxDimension / shape.base, maxDimension / shape.height);
      case 'ibeam':
        return Math.min(maxDimension / shape.width, maxDimension / shape.height);
      default:
        return 100;
    }
  };

  // Draw shape on canvas
  const drawShape = (ctx: CanvasRenderingContext2D, shape: Shape, scale: number, centerX: number, centerY: number) => {
    ctx.save();
    ctx.translate(centerX, centerY);
    ctx.fillStyle = colors.shape;
    ctx.strokeStyle = colors.shape;
    ctx.lineWidth = 2;

    switch (shape.type) {
      case 'rectangle':
        ctx.fillRect(
          -shape.width * scale / 2,
          -shape.height * scale / 2,
          shape.width * scale,
          shape.height * scale
        );
        break;

      case 'circle':
        ctx.beginPath();
        ctx.arc(0, 0, shape.radius * scale, 0, 2 * Math.PI);
        ctx.fill();
        break;

      case 'triangle':
        ctx.beginPath();
        ctx.moveTo(-shape.base * scale / 2, shape.height * scale / 2);
        ctx.lineTo(shape.base * scale / 2, shape.height * scale / 2);
        ctx.lineTo(0, -shape.height * scale / 2);
        ctx.closePath();
        ctx.fill();
        break;

      case 'ibeam':
        const { height, width, webThickness, flangeThickness } = shape;
        
        // Draw flanges
        ctx.fillRect(
          -width * scale / 2,
          -height * scale / 2,
          width * scale,
          flangeThickness * scale
        );
        ctx.fillRect(
          -width * scale / 2,
          (height - flangeThickness) * scale / 2,
          width * scale,
          flangeThickness * scale
        );
        
        // Draw web
        ctx.fillRect(
          -webThickness * scale / 2,
          -height * scale / 2 + flangeThickness * scale,
          webThickness * scale,
          (height - 2 * flangeThickness) * scale
        );
        break;
    }

    ctx.restore();
  };

  // Draw axes
  const drawAxes = (ctx: CanvasRenderingContext2D, centerX: number, centerY: number) => {
    ctx.save();
    ctx.strokeStyle = colors.axis;
    ctx.lineWidth = 2;
    ctx.font = '14px Arial';
    ctx.fillStyle = colors.text;

    // X-axis
    ctx.beginPath();
    ctx.moveTo(50, centerY);
    ctx.lineTo(width - 50, centerY);
    ctx.stroke();
    
    // X-axis arrow
    ctx.beginPath();
    ctx.moveTo(width - 55, centerY - 5);
    ctx.lineTo(width - 50, centerY);
    ctx.lineTo(width - 55, centerY + 5);
    ctx.stroke();
    
    // X-axis label
    ctx.fillText('X', width - 40, centerY - 10);

    // Y-axis
    ctx.beginPath();
    ctx.moveTo(centerX, 50);
    ctx.lineTo(centerX, height - 50);
    ctx.stroke();
    
    // Y-axis arrow
    ctx.beginPath();
    ctx.moveTo(centerX - 5, 55);
    ctx.lineTo(centerX, 50);
    ctx.lineTo(centerX + 5, 55);
    ctx.stroke();
    
    // Y-axis label
    ctx.fillText('Y', centerX + 10, 65);

    // Origin
    ctx.fillText('O', centerX + 5, centerY - 5);

    ctx.restore();
  };

  // Draw grid
  const drawGrid = (ctx: CanvasRenderingContext2D, centerX: number, centerY: number) => {
    ctx.save();
    ctx.strokeStyle = colors.grid;
    ctx.lineWidth = 1;

    // Vertical grid lines
    for (let x = -200; x <= 200; x += 50) {
      ctx.beginPath();
      ctx.moveTo(centerX + x, 50);
      ctx.lineTo(centerX + x, height - 50);
      ctx.stroke();
    }

    // Horizontal grid lines
    for (let y = -200; y <= 200; y += 50) {
      ctx.beginPath();
      ctx.moveTo(50, centerY + y);
      ctx.lineTo(width - 50, centerY + y);
      ctx.stroke();
    }

    ctx.restore();
  };

  // Draw moment of inertia visualization
  const drawMomentOfInertia = (ctx: CanvasRenderingContext2D, centerX: number, centerY: number, scale: number) => {
    ctx.save();
    ctx.globalAlpha = 0.3;
    
    // Draw moment of inertia ellipse for 2D shapes
    if (['rectangle', 'circle', 'triangle', 'ibeam'].includes(shape.type)) {
      const ixx = results.ixx;
      const iyy = results.iyy;
      
      // Calculate ellipse radii (scaled for visualization)
      const scaleFactor = 1000; // Adjust for visual appeal
      const rx = Math.sqrt(iyy * scaleFactor) * scale;
      const ry = Math.sqrt(ixx * scaleFactor) * scale;
      
      ctx.strokeStyle = colors.axis;
      ctx.lineWidth = 3;
      ctx.setLineDash([5, 5]);
      
      ctx.beginPath();
      ctx.ellipse(centerX, centerY, rx, ry, 0, 0, 2 * Math.PI);
      ctx.stroke();
    }
    
    ctx.restore();
  };

  // Draw dimension labels
  const drawDimensions = (ctx: CanvasRenderingContext2D, shape: Shape, centerX: number, centerY: number, scale: number) => {
    ctx.save();
    ctx.font = '12px Arial';
    ctx.fillStyle = colors.text;
    ctx.strokeStyle = colors.text;
    ctx.lineWidth = 1;
    ctx.setLineDash([2, 2]);

    switch (shape.type) {
      case 'rectangle':
        // Width
        ctx.beginPath();
        ctx.moveTo(centerX - shape.width * scale / 2, centerY + shape.height * scale / 2 + 20);
        ctx.lineTo(centerX + shape.width * scale / 2, centerY + shape.height * scale / 2 + 20);
        ctx.stroke();
        ctx.fillText(
          `${shape.width.toFixed(2)} m`,
          centerX - 30,
          centerY + shape.height * scale / 2 + 35
        );
        
        // Height
        ctx.beginPath();
        ctx.moveTo(centerX + shape.width * scale / 2 + 20, centerY - shape.height * scale / 2);
        ctx.lineTo(centerX + shape.width * scale / 2 + 20, centerY + shape.height * scale / 2);
        ctx.stroke();
        ctx.fillText(
          `${shape.height.toFixed(2)} m`,
          centerX + shape.width * scale / 2 + 35,
          centerY - 10
        );
        break;

      case 'circle':
        // Radius
        ctx.beginPath();
        ctx.moveTo(centerX, centerY);
        ctx.lineTo(centerX + shape.radius * scale, centerY);
        ctx.stroke();
        ctx.fillText(
          `${shape.radius.toFixed(2)} m`,
          centerX + shape.radius * scale / 2 - 20,
          centerY - 10
        );
        break;
    }

    ctx.restore();
  };

  // Main draw function
  const draw = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Clear canvas
    ctx.clearRect(0, 0, width, height);

    const centerX = width / 2;
    const centerY = height / 2;
    const scale = calculateScale(shape);

    // Draw grid
    drawGrid(ctx, centerX, centerY);

    // Draw axes
    drawAxes(ctx, centerX, centerY);

    // Draw shape
    drawShape(ctx, shape, scale, centerX, centerY);

    // Draw moment of inertia visualization
    drawMomentOfInertia(ctx, centerX, centerY, scale);

    // Draw dimensions
    drawDimensions(ctx, shape, centerX, centerY, scale);
  };

  // Effect to draw when shape or results change
  useEffect(() => {
    draw();
  }, [shape, results, axis]);

  return (
    <div className="bg-white rounded-lg shadow-md p-4 mb-6">
      <h3 className="text-lg font-semibold text-gray-800 mb-4">2D Visualization</h3>
      <canvas
        ref={canvasRef}
        width={width}
        height={height}
        className="border border-gray-200 rounded-lg"
      />
    </div>
  );
};

export default Visualization2D;