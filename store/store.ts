import { configureStore } from "@reduxjs/toolkit";
import { positionApi } from "@/features/positions/positionApi";
import positionReducer from "@/features/positions/positionSlice";

export const store = configureStore({
  reducer: {
    position: positionReducer,
    [positionApi.reducerPath]: positionApi.reducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(positionApi.middleware),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
