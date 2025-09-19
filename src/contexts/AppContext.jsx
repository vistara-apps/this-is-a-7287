import React, { createContext, useContext, useReducer } from 'react';
import { v4 as uuidv4 } from 'uuid';

const AppContext = createContext();

const initialState = {
  user: {
    userId: 'user_1',
    email: 'demo@videoflow.ai',
    subscriptionTier: 'pro',
    credits: 100
  },
  projects: [
    {
      projectId: uuidv4(),
      projectName: 'Marketing Campaign Q1',
      sequenceData: [],
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      thumbnail: 'https://images.unsplash.com/photo-1551434678-e076c223a692?w=300&h=200&fit=crop'
    },
    {
      projectId: uuidv4(),
      projectName: 'Product Demo Video',
      sequenceData: [],
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      thumbnail: 'https://images.unsplash.com/photo-1553877522-43269d4ea984?w=300&h=200&fit=crop'
    }
  ],
  assets: [],
  scenarios: []
};

function appReducer(state, action) {
  switch (action.type) {
    case 'CREATE_PROJECT':
      const newProject = {
        projectId: uuidv4(),
        projectName: action.payload.name,
        sequenceData: [],
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        thumbnail: 'https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=300&h=200&fit=crop'
      };
      return {
        ...state,
        projects: [...state.projects, newProject]
      };
    
    case 'UPDATE_PROJECT':
      return {
        ...state,
        projects: state.projects.map(project =>
          project.projectId === action.payload.projectId
            ? { ...project, ...action.payload.updates, updatedAt: new Date().toISOString() }
            : project
        )
      };
    
    case 'ADD_ASSET':
      const newAsset = {
        assetId: uuidv4(),
        projectId: action.payload.projectId,
        assetType: action.payload.type,
        url: action.payload.url,
        metadata: action.payload.metadata || {}
      };
      return {
        ...state,
        assets: [...state.assets, newAsset]
      };
    
    case 'USE_CREDITS':
      return {
        ...state,
        user: {
          ...state.user,
          credits: Math.max(0, state.user.credits - action.payload.amount)
        }
      };
    
    default:
      return state;
  }
}

export function AppProvider({ children }) {
  const [state, dispatch] = useReducer(appReducer, initialState);

  return (
    <AppContext.Provider value={{ state, dispatch }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
}