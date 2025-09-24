import React from 'react';
import { useDispatch } from 'react-redux';
import { updateStatus } from '../redux/slices/memberSlice';

const StatusSelector = ({ member }) => {
  const dispatch = useDispatch();

  const handleChange = (e) => {
    dispatch(updateStatus({ id: member.id, status: e.target.value }));
  };

  return (
    <div className="flex items-center gap-2">
      <label>Status:</label>
      <select
        value={member.status}
        onChange={handleChange}
        className="border p-1 rounded"
      >
        <option value="active">Active</option>
        <option value="busy">Busy</option>
        <option value="offline">Offline</option>
      </select>
    </div>
  );
};

export default StatusSelector;

