import { createSlice } from "@reduxjs/toolkit";

const wishlistSlice = createSlice({
  name: "wishlist",
  initialState: [],
  reducers: {
    addToWishlist: (state, action) => {
      const id = action.payload;
      // check if product already exists
      if (!state.includes(id)) {
        state.push(id);
      }
    },
    removeFromWishlist: (state, action) => {
      return state.filter((itemId) => itemId !== action.payload);
    },
  },
});

export const wishlistActions = wishlistSlice.actions;

export default wishlistSlice.reducer;