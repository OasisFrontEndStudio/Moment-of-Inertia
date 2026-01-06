import React, { createContext, useContext, useReducer, ReactNode } from 'react';
import { AppState, AppAction, Shape } from '../types/shapes';
import { DEFAULT_SHAPES, DEFAULT_MATERIAL } from '../utils/constants';
import { calculateMomentOfInertia } from '../utils/calculations';

// Initial state
const initialState: AppState = {
  shape: DEFAULT_SHAPES['rectangle'],
  shapeType: 'rectangle',
  axis: 'x',
  material: DEFAULT_MATERIAL,
  density: DEFAULT_MATERIAL.density,
  results: calculateMomentOfInertia(DEFAULT_SHAPES['rectangle'], DEFAULT_MATERIAL.density)
};

// Reducer function
const appReducer = (state: AppState, action: AppAction): AppState => {
  switch (action.type) {
    case 'SET_SHAPE_TYPE': {
      const newShapeType = action.payload;
      const newShape = DEFAULT_SHAPES[newShapeType];
      const newResults = calculateMomentOfInertia(newShape, state.density);
      
      return {
        ...state,
        shapeType: newShapeType,
        shape: newShape,
        results: newResults
      };
    }
    
    case 'UPDATE_DIMENSION': {
      const { name, value } = action.payload;
      const updatedShape = {
        ...state.shape,
        [name]: value
      } as Shape;
      
      const newResults = calculateMomentOfInertia(updatedShape, state.density);
      
      return {
        ...state,
        shape: updatedShape,
        results: newResults
      };
    }
    
    case 'SET_AXIS':
      return {
        ...state,
        axis: action.payload
      };
    
    case 'SET_MATERIAL': {
      const newMaterial = action.payload;
      const newResults = calculateMomentOfInertia(state.shape, newMaterial.density);
      
      return {
        ...state,
        material: newMaterial,
        density: newMaterial.density,
        results: newResults
      };
    }
    
    case 'SET_DENSITY': {
      const newDensity = action.payload;
      const newResults = calculateMomentOfInertia(state.shape, newDensity);
      
      return {
        ...state,
        density: newDensity,
        results: newResults
      };
    }
    
    case 'UPDATE_RESULTS':
      return {
        ...state,
        results: action.payload
      };
    
    default:
      return state;
  }
};

// Create context
interface AppContextType {
  state: AppState;
  dispatch: React.Dispatch<AppAction>;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

// Provider component
export const AppProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [state, dispatch] = useReducer(appReducer, initialState);
  
  return (
    <AppContext.Provider value={{ state, dispatch }}>
      {children}
    </AppContext.Provider>
  );
};

// Custom hook for using the context
export const useAppContext = () => {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useAppContext must be used within an AppProvider');
  }
  return context;
};
