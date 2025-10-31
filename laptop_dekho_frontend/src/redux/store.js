import { configureStore } from '@reduxjs/toolkit';
import userSlice from "./slices/userSlice"
import productDescription from "./slices/productDescription"


export const store = configureStore({
  reducer: {
    user: userSlice,
    productDescription: productDescription,
  },
});