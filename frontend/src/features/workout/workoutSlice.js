import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axiosInstance from '../../services/api/axiosInstance';

const initialState = {
  workouts: [],
  recommendations: [],
  currentWorkout: null,
  isLoading: false,
  error: null,
};

export const fetchWorkouts = createAsyncThunk(
  'workout/fetchWorkouts',
  async (_, { rejectWithValue }) => {
    try {
      const response = await axiosInstance.get('/workouts');
      return response.data.data.workouts;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch workouts');
    }
  }
);

export const createWorkout = createAsyncThunk(
  'workout/createWorkout',
  async (workoutData, { rejectWithValue }) => {
    try {
      const response = await axiosInstance.post('/workouts', workoutData);
      return response.data.data.workout;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to create workout');
    }
  }
);

export const fetchWorkoutRecommendations = createAsyncThunk(
  'workout/fetchRecommendations',
  async (_, { rejectWithValue }) => {
    try {
      const response = await axiosInstance.get('/workouts/recommendations');
      return response.data.data.recommendations;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch recommendations');
    }
  }
);

const workoutSlice = createSlice({
  name: 'workout',
  initialState,
  reducers: {
    clearError: (state) => {
      state.error = null;
    },
    setCurrentWorkout: (state, action) => {
      state.currentWorkout = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchWorkouts.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchWorkouts.fulfilled, (state, action) => {
        state.isLoading = false;
        state.workouts = action.payload;
      })
      .addCase(fetchWorkouts.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload;
      })
      .addCase(createWorkout.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(createWorkout.fulfilled, (state, action) => {
        state.isLoading = false;
        state.workouts.push(action.payload);
      })
      .addCase(createWorkout.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload;
      })
      .addCase(fetchWorkoutRecommendations.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchWorkoutRecommendations.fulfilled, (state, action) => {
        state.isLoading = false;
        state.recommendations = action.payload;
      })
      .addCase(fetchWorkoutRecommendations.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload;
      });
  },
});

export const { clearError, setCurrentWorkout } = workoutSlice.actions;
export default workoutSlice.reducer;