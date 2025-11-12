"use client";

import React, { createContext, useContext, useReducer, ReactNode } from 'react';
import type { AppState, AppAction, UserProfile, WorkoutSession } from './types';

const initialState: AppState = {
  userProfile: {
    name: 'Alex Doe',
    age: 30,
    weight: 75,
    height: 180,
    fitnessLevel: 'Intermediate',
    goals: 'Lose 5kg and build muscle.',
  },
  workouts: [
    { id: '1', date: new Date(new Date().setDate(new Date().getDate() - 5)), type: 'Running', duration: 30, intensity: 7 },
    { id: '2', date: new Date(new Date().setDate(new Date().getDate() - 4)), type: 'Weightlifting', duration: 60, intensity: 8 },
    { id: '3', date: new Date(new Date().setDate(new Date().getDate() - 3)), type: 'Yoga', duration: 45, intensity: 4 },
    { id: '4', date: new Date(new Date().setDate(new Date().getDate() - 2)), type: 'Running', duration: 35, intensity: 7 },
    { id: '5', date: new Date(new Date().setDate(new Date().getDate() - 1)), type: 'Weightlifting', duration: 55, intensity: 8 },
  ],
};

const AppContext = createContext<{
  state: AppState;
  dispatch: React.Dispatch<AppAction>;
} | undefined>(undefined);

const appReducer = (state: AppState, action: AppAction): AppState => {
  switch (action.type) {
    case 'ADD_WORKOUT':
      return {
        ...state,
        workouts: [...state.workouts, action.payload],
      };
    case 'UPDATE_PROFILE':
      return {
        ...state,
        userProfile: { ...state.userProfile, ...action.payload },
      };
    case 'SET_GOALS':
      return {
        ...state,
        userProfile: { ...state.userProfile, goals: action.payload },
      };
    default:
      return state;
  }
};

export const AppProvider = ({ children }: { children: ReactNode }) => {
  const [state, dispatch] = useReducer(appReducer, initialState);

  return (
    <AppContext.Provider value={{ state, dispatch }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
