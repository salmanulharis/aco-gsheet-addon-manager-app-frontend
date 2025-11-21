import { configureStore } from '@reduxjs/toolkit';
import userReducer from './slices/userSlices';

// Configure the Redux store with the slice reducer
const store = configureStore({
  reducer: {
    user: userReducer,
  },
});

export default store;