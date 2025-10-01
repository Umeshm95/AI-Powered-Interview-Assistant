// import { createSlice } from "@reduxjs/toolkit";

// const candidateSlice = createSlice({
//   name: "candidates",
//   initialState: { list: [] },
//   reducers: {
//     addCandidate: (state, action) => {
//       state.list.push(action.payload);
//     },
//     updateCandidate: (state, action) => {
//       const idx = state.list.findIndex((c) => c.id === action.payload.id);
//       if (idx !== -1) {
//         state.list[idx] = { ...state.list[idx], ...action.payload };
//       }
//     },
//   },
// });

// export const { addCandidate, updateCandidate } = candidateSlice.actions;
// export default candidateSlice.reducer;




// old

// import { createSlice } from "@reduxjs/toolkit";

// const candidateSlice = createSlice({
//   name: "candidates",
//   initialState: { list: [] },
//   reducers: {
//     addCandidate: (state, action) => {
//       state.list.push(action.payload);
//     },
//     updateCandidate: (state, action) => {
//       const idx = state.list.findIndex(c => c.id === action.payload.id);
//       if (idx !== -1) {
//         state.list[idx] = { ...state.list[idx], ...action.payload };
//       }
//     },
//     clearCandidates: (state) => {
//       state.list = [];
//     },
//   },
// });

// export const { addCandidate, updateCandidate, clearCandidates } = candidateSlice.actions;
// export default candidateSlice.reducer;





// new

import { createSlice } from "@reduxjs/toolkit";

const candidateSlice = createSlice({
  name: "candidates",
  initialState: { list: [] },
  reducers: {
    addCandidate: (state, action) => { state.list.push(action.payload); },
    updateCandidate: (state, action) => {
      const idx = state.list.findIndex(c => c.id === action.payload.id);
      if (idx !== -1) state.list[idx] = { ...state.list[idx], ...action.payload };
    },
    clearCandidates: (state) => { state.list = []; }, // ✅ new
  },
});

export const { addCandidate, updateCandidate, clearCandidates } = candidateSlice.actions;
export default candidateSlice.reducer;