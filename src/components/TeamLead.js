import React, { useState } from 'react';
import { useSelector } from 'react-redux';
import MemberCard from '../components/MemberCard';
import TaskForm from '../components/TaskForm';
import TaskList from '../components/TaskList';
import { addTask } from '../redux/slices/taskSlice';

const TeamLeadView = () => {
  const members = useSelector(state => state.members);
  const [filter, setFilter] = useState('all');
  const [sort, setSort] = useState('name');
   const [tasks, setTasks] = useState([]);

  const filteredMembers = members
    .filter(m => filter === 'all' ? true : m.status === filter)
    .sort((a, b) =>
      sort === 'name' ? a.name.localeCompare(b.name) : a.status.localeCompare(b.status)
    );

  return (
    <div>
      <div className="flex gap-4 mb-4">
        <select
          value={filter}
          onChange={e => setFilter(e.target.value)}
          className="border p-2 rounded"
        >
          <option value="all">All</option>
          <option value="active">Active</option>
          <option value="busy">Busy</option>
          <option value="offline">Offline</option>
        </select>

        <select
          value={sort}
          onChange={e => setSort(e.target.value)}
          className="border p-2 rounded"
        >
          <option value="name">Sort by Name</option>
          <option value="status">Sort by Status</option>
        </select>
      </div>

      <div className="grid gap-4 grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
        {filteredMembers.map(member => (
          <MemberCard key={member.id} member={member} showAssignTask={true} />
        ))}
      </div>
      {/* <TaskForm addTask={addTask} />
      <TaskList tasks={tasks} /> */}
    </div>
  );
};

export default TeamLeadView;
