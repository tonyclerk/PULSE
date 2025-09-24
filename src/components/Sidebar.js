import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { setRole } from '../redux/slices/roleSlice';

const Sidebar = () => {
  const dispatch = useDispatch();
  const role = useSelector(state => state.roles);

  return (
    <div className="w-64 h-screen bg-gray-800 text-white flex flex-col p-4">
      <h1 className="text-2xl font-bold mb-8">Team Pulse</h1>

      <button
        className={`mb-4 p-2 rounded hover:bg-gray-700 ${role === 'lead' ? 'bg-gray-700' : ''}`}
        onClick={() => dispatch(setRole('lead'))}
      >
        Team Lead View
      </button>

      <button
        className={`mb-4 p-2 rounded hover:bg-gray-700 ${role === 'member' ? 'bg-gray-700' : ''}`}
        onClick={() => dispatch(setRole('member'))}
      >
        Team Member View
      </button>
    </div>
  );
};

export default Sidebar;
