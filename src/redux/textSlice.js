import { createSlice } from '@reduxjs/toolkit';
const initialValue = {
  text: '',
};

const textSlice = createSlice({
  name: 'data',
  initialState: initialValue,
  reducers: {
    changetext: (state, action) => {
      state.text = action.payload;
    },
  },
});

export const { changetext } = textSlice.actions;

export default textSlice.reducer;
