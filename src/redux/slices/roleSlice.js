import { createSlice } from '@reduxjs/toolkit';

const roleSlice = createSlice({
  name: 'roles',
  initialState: 'member',
  reducers: {
    setRole: (state, action) => action.payload,
  },
});

export const { setRole } = roleSlice.actions;
export default roleSlice.reducer;
