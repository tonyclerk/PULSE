import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addTask } from '../redux/slices/taskSlice';

const TaskForm = () => {
  const dispatch = useDispatch();
  const members = useSelector(state => state.members);

  const [selectedMember, setSelectedMember] = useState(members[0]?.id || '');
  const [taskTitle, setTaskTitle] = useState('');
  const [dueDate, setDueDate] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!taskTitle.trim() || selectedMember === '') return;

    dispatch(addTask({
      id: Date.now(),
      memberId: parseInt(selectedMember),
      title: taskTitle,
      dueDate,
      progress: 0
    }));

    setTaskTitle('');
    setDueDate('');
  };

  return (
    <form onSubmit={handleSubmit} className="border p-4 rounded shadow bg-white flex flex-col gap-4 mb-6">
      <h2 className="text-lg font-bold">Assign Task</h2>

      <select
        value={selectedMember}
        onChange={(e) => setSelectedMember(e.target.value)}
        className="border p-2 rounded"
      >
        {members.map(member => (
          <option key={member.id} value={member.id}>{member.name}</option>
        ))}
      </select>

      <input
        type="text"
        placeholder="Task title"
        value={taskTitle}
        onChange={(e) => setTaskTitle(e.target.value)}
        className="border p-2 rounded"
      />

      <input
        type="date"
        value={dueDate}
        onChange={(e) => setDueDate(e.target.value)}
        className="border p-2 rounded"
      />

      <button
        type="submit"
        className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600"
      >
        Assign Task
      </button>
    </form>
  );
};

export default TaskForm;
