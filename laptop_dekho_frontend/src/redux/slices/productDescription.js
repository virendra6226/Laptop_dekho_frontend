import { createSlice } from "@reduxjs/toolkit";

const initialDescData = {};

const productDescription = createSlice({
  name: "productDescription",
  initialState: {
    data: initialDescData,
    loading: false,
    error: null,
  },
  reducers: {
    updateDesc: (state, action) => {
      state.data = { ...state.data, ...action.payload };
    },
  },
});

export const {
  updateDesc,
} = productDescription.actions;

export default productDescription.reducer;
