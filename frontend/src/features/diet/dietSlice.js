import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axiosInstance from '../../services/api/axiosInstance';

const initialState = {
  diets: [],
  recommendations: [],
  currentDiet: null,
  isLoading: false,
  error: null,
};

export const fetchDiets = createAsyncThunk(
  'diet/fetchDiets',
  async (_, { rejectWithValue }) => {
    try {
      const response = await axiosInstance.get('/diets');
      return response.data.data.diets;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch diets');
    }
  }
);

export const createDiet = createAsyncThunk(
  'diet/createDiet',
  async (dietData, { rejectWithValue }) => {
    try {
      const response = await axiosInstance.post('/diets', dietData);
      return response.data.data.diet;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to create diet');
    }
  }
);

export const fetchDietRecommendations = createAsyncThunk(
  'diet/fetchRecommendations',
  async (_, { rejectWithValue }) => {
    try {
      const response = await axiosInstance.get('/diets/recommendations');
      return response.data.data.recommendations;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch recommendations');
    }
  }
);

const dietSlice = createSlice({
  name: 'diet',
  initialState,
  reducers: {
    clearError: (state) => {
      state.error = null;
    },
    setCurrentDiet: (state, action) => {
      state.currentDiet = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchDiets.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchDiets.fulfilled, (state, action) => {
        state.isLoading = false;
        state.diets = action.payload;
      })
      .addCase(fetchDiets.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload;
      })
      .addCase(createDiet.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(createDiet.fulfilled, (state, action) => {
        state.isLoading = false;
        state.diets.push(action.payload);
      })
      .addCase(createDiet.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload;
      })
      .addCase(fetchDietRecommendations.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchDietRecommendations.fulfilled, (state, action) => {
        state.isLoading = false;
        state.recommendations = action.payload;
      })
      .addCase(fetchDietRecommendations.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload;
      });
  },
});

export const { clearError, setCurrentDiet } = dietSlice.actions;
export default dietSlice.reducer;