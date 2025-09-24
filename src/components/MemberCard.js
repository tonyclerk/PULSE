import React from 'react';
import StatusSelector from './StatusSelector';
import { useDispatch } from 'react-redux';
import { addTask } from '../redux/slices/taskSlice';
import { useState } from 'react';
import { updateTaskStatus } from '../redux/slices/taskSlice';

const MemberCard = ({ member, showAssignTask }) => {
  const dispatch = useDispatch();
  const [taskTitle, setTaskTitle] = useState('');

  const handleAssignTask = () => {
    if (!taskTitle.trim()) return;
    dispatch(
      addTask({
        id: Date.now(),
        memberId: member.id,
        title: taskTitle,
        status: 'pending',
      })
    );
    setTaskTitle('');
  };

  return (
    <div className="border p-4 rounded shadow bg-white flex flex-col gap-4">
        <img
      src={member.avatar}
      alt={member.name}
      className="w-16 h-16 rounded-full mb-2"
    />
      <h3 className="text-lg font-semibold">{member.name}</h3>
      <p className="text-gray-600">{member.email}</p>

      {/* Status Selector */}
      <StatusSelector member={member} />

      {showAssignTask && (
        <div className="flex flex-col gap-2 mt-2">
          <input
            type="text"
            placeholder="Task title"
            value={taskTitle}
            onChange={(e) => setTaskTitle(e.target.value)}
            className="border p-2 rounded"
          />
          <button
            onClick={handleAssignTask}
            className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
          >
            Assign Task
          </button>
        </div>
      )}
    </div>
  );
};

export default MemberCard;
