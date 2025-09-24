import React from 'react';
import { useDispatch } from 'react-redux';
import { updateTaskStatus } from '../redux/slices/taskSlice';

const TaskList = ({ tasks }) => {
  const dispatch = useDispatch();

  const handleProgressChange = (task, delta) => {
    let newProgress = (task.progress || 0) + delta;
    if (newProgress < 0) newProgress = 0;
    if (newProgress > 100) newProgress = 100;

    dispatch(
      updateTaskStatus({ id: task.id, progress: newProgress })
    );
  };

  return (
    <div className="flex flex-col gap-4">
      {tasks.map(task => (
        <div key={task.id} className="border p-4 rounded bg-white shadow flex flex-col gap-2">
          <h3 className="font-semibold">{task.title}</h3>
          <p className="text-gray-600">Due: {task.dueDate || 'N/A'}</p>

          <div className="flex items-center gap-2">
            <button
              className="bg-red-500 text-white px-2 py-1 rounded"
              onClick={() => handleProgressChange(task, -10)}
            >
              -10%
            </button>
            <div className="w-full bg-gray-200 h-4 rounded overflow-hidden">
              <div
                className="bg-green-500 h-4 rounded"
                style={{ width: `${task.progress || 0}%` }}
              ></div>
            </div>
            <button
              className="bg-green-500 text-white px-2 py-1 rounded"
              onClick={() => handleProgressChange(task, 10)}
            >
              +10%
            </button>
            <span>{task.progress || 0}%</span>
          </div>
        </div>
      ))}
    </div>
  );
};

export default TaskList;

