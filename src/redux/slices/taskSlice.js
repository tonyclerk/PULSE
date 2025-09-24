import { createSlice } from '@reduxjs/toolkit';

const taskSlice = createSlice({
  name: 'tasks',
  initialState: [],
  reducers: {
    addTask: (state, action) => {
      state.push({ ...action.payload, progress: 0 }); // immer-safe mutation
    },
    updateTaskStatus: (state, action) => {
      const { id, status, progress } = action.payload;
      const task = state.find(t => t.id === id);
      if (task) {
        if (status !== undefined) task.status = status;
        if (progress !== undefined) task.progress = progress;
      }
    },
  },
});

export const { addTask, updateTaskStatus } = taskSlice.actions;
export default taskSlice.reducer;
