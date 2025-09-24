import { configureStore } from '@reduxjs/toolkit';
import memberReducer from './slices/memberSlice';
import roleReducer from './slices/roleSlice';
import taskReducer from './slices/taskSlice';

const store = configureStore({
  reducer: {
    members: memberReducer,
    roles: roleReducer,
    tasks: taskReducer,
  },
});

export default store;
