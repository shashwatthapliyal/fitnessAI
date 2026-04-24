import { configureStore } from '@reduxjs/toolkit';
import authReducer from '../features/auth/authSlice';
import dietReducer from '../features/diet/dietSlice';
import workoutReducer from '../features/workout/workoutSlice';

export const store = configureStore({
  reducer: {
    auth: authReducer,
    diet: dietReducer,
    workout: workoutReducer,
  },
});

export default store;