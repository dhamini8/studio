export interface WorkoutSession {
  id: string;
  date: Date;
  type: string;
  duration: number; // in minutes
  intensity: number; // 1-10 scale
}

export interface UserProfile {
  name: string;
  age: number;
  weight: number; // in kg
  height: number; // in cm
  fitnessLevel: 'Beginner' | 'Intermediate' | 'Advanced';
  goals: string;
}

export type AppState = {
  userProfile: UserProfile;
  workouts: WorkoutSession[];
};

export type AppAction =
  | { type: 'ADD_WORKOUT'; payload: WorkoutSession }
  | { type: 'UPDATE_PROFILE'; payload: Partial<UserProfile> }
  | { type: 'SET_GOALS'; payload: string };
