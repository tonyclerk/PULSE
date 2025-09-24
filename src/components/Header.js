import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { setRole } from '../redux/slices/roleSlice';

const Header = () => {
  const role = useSelector(state => state.roles);
  const members = useSelector(state => state.members);
  const dispatch = useDispatch();
  const loggedInMember = members.find(m => m.id === 0);
  
  return (
    <header className="bg-blue-600 text-white p-4 flex justify-between items-center">
      <h1 className="text-xl font-bold">Team Pulse Dashboard</h1>
      <select
        className="bg-blue-500 px-2 py-1 rounded"
        value={role}
        onChange={(e) => dispatch(setRole(e.target.value))}
      >
        <option value="member">Member</option>
        <option value="lead">Team Lead</option>
      </select>
      {role === 'member' && loggedInMember && (
        <div className="flex items-center gap-2">
          <img
            src={loggedInMember.avatar}
            alt={loggedInMember.name}
            className="w-10 h-10 rounded-full"
          />
          <span>{loggedInMember.name}</span>
        </div>
      )}

      {role === 'lead' && (
        <div className="text-gray-300">Team Lead View</div>
      )}
    </header>
  );
};

export default Header;
