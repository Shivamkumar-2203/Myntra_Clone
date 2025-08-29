// // src/store/bagSlice.js
// import { createSlice } from "@reduxjs/toolkit";

// const bagSlice = createSlice({
//   name: "bag",
//   initialState: [],
//   reducers: {
//     addItem(state, action) {
//       state.push(action.payload);
//     },
//     removeItem(state, action) {
//       return state.filter(item => item.id !== action.payload);
//     },
//   },
// });

// export const bagActions = bagSlice.actions;
// export default bagSlice;
import { createSlice } from "@reduxjs/toolkit";

const bagSlice = createSlice({
  name: "bag",
  initialState: [],
  reducers: {
    addToBag: (state, action) => {
      const id = action.payload;
      // check if product already exists
      if (!state.includes(id)) {
        state.push(id);
      }
    },
    removeFromBag: (state, action) => {
      return state.filter((itemId) => itemId !== action.payload);
    },
  },
});

export const bagActions = bagSlice.actions;

export default bagSlice;