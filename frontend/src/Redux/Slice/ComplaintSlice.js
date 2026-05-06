import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  complaints: [],
  loading: false,
  error: null,
  toggleDrawer: true,
  states: [],
  cities: [],
  complaintType: null,
};

const complaintSlice = createSlice({
  name: "complaint",
  initialState,
  reducers: {
    setToggleDrawer: (state, action) => {
      state.toggleDrawer = action.payload;
    },

    addComplaint: (state, action) => {
      state.complaints.push(action.payload);
    },

    setState: (state, action) => {
      state.states = action.payload
    },

    setCities: (state, action) => {
      state.cities = action.payload
    },
    setComplaintType: (state, action) => {
      state.complaintType = action.payload;
    },
    reset: () => initialState,
  },
});

// export actions
export const {
  addComplaint,
  setToggleDrawer,
  setState,
  setCities,
  setComplaintType,
  reset,
} = complaintSlice.actions;

// export reducer
export default complaintSlice.reducer;