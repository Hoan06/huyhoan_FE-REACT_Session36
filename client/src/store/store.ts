import { configureStore } from "@reduxjs/toolkit";
import taskReducer from "../features/taskSlice";

export const store = configureStore({
  reducer: {
    task: taskReducer,
  },
});

// dinh nghia type cho all state
export type RootState = ReturnType<typeof store.getState>;

// dinh nghia type cho dispatch
export type AppDispath = typeof store.dispatch;
