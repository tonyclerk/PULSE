import { createSlice } from '@reduxjs/toolkit';

const membersSlice = createSlice({
  name: 'members',
  initialState: [],
  reducers: {
    updateStatus: (state, action) => {
      const { id, status } = action.payload;
      const member = state.find(m => m.id === id);
      if (member) {
        member.status = status;
      }
    },
    setMembers: (state, action) => {
      // Replace the entire members list with new data
      return action.payload;
    },
  },
});

export const { updateStatus, setMembers } = membersSlice.actions;
export default membersSlice.reducer;
