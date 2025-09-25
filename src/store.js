import { configureStore, createSlice } from '@reduxjs/toolkit';

const counterSlice = createSlice({
  name: "counter",
  initialState: { count: 0 },
  reducers: {
    add: s => {s.count += 1},
    sub: s => {s.count -= 1},
    reset: s => {s.count = 0},
  }
})

export const { add, sub, reset } = counterSlice.actions;

export const store = configureStore({
  reducer: {
    counter: counterSlice.reducer
  }
});