import React from 'react';
import { useSelector } from 'react-redux';
import StatusSelector from '../components/StatusSelector';
import TaskList from '../components/TaskList';

const TeamMemberView = () => {
  const members = useSelector(state => state.members);
  const tasks = useSelector(state => state.tasks);
  const myId = 0; // Replace with logged-in member ID

  const myMember = members.find(m => m.id === myId);
  const myTasks = tasks.filter(t => t.memberId === myId);

  return (
    <div className="flex flex-col gap-6">
      {/* Update Your Status */}
      {myMember && (
        <div className="border p-4 rounded shadow bg-white">
          <h2 className="text-xl font-bold mb-2">Update Your Status</h2>
          <StatusSelector member={myMember} />
        </div>
      )}

      {/* View Your Tasks */}
      <div className="border p-4 rounded shadow bg-white">
        <h2 className="text-xl font-bold mb-4">Your Tasks</h2>
        {myTasks.length === 0 ? <p>No tasks assigned</p> : <TaskList tasks={myTasks} />}
      </div>
    </div>
  );
};

export default TeamMemberView;
