import { configureStore } from "@reduxjs/toolkit";
import summariesReducer from "../features/summaries/summariesSlice";

export const store = configureStore({
  reducer: {
    summaries: summariesReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
