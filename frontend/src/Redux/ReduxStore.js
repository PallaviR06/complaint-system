import { configureStore } from "@reduxjs/toolkit";
import ComplaintSlice from "./Slice/ComplaintSlice";

export const store = configureStore({
  reducer: {
    complaint: ComplaintSlice,
  },
});