import { createSlice, PayloadAction } from "@reduxjs/toolkit";

export type PositionsState = {
  selectedPositionId: string | null;
};

const initialState: PositionsState = {
  selectedPositionId: null,
};

const positionSlice = createSlice({
  name: "position",
  initialState,
  reducers: {
    selectPosition(state, action: PayloadAction<string | null>) {
      state.selectedPositionId = action.payload;
    },
  },
});

export const { selectPosition } = positionSlice.actions;
export default positionSlice.reducer;
