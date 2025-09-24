import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import MemberCard from '../components/MemberCard';
import TaskForm from '../components/TaskForm';
import TaskList from '../components/TaskList';
import { setMembers } from '../redux/slices/memberSlice';
import TeamLeadView from '../components/TeamLead';
import TeamMemberView from '../components/Member';
import { setRole } from '../redux/slices/roleSlice';
import TaskPieChart from '../components/TaskPieChart';
import Sidebar from '../components/Sidebar';
import axios from 'axios';

const Dashboard = () => {
  const dispatch = useDispatch();
  const members = useSelector((state) => state.members);
  const role = useSelector(state => state.roles);
  const [tasks, setTasks] = useState([]);

  useEffect(() => {
    // Fetch mock users from randomuser.me
    fetch('https://randomuser.me/api/?results=5&nat=us')
      .then((res) => res.json())
      .then((data) => {
        const users = data.results.map((u, idx) => ({
          id: idx,
          name: `${u.name.first} ${u.name.last}`,
          email: u.email,
          status: 'active',
          avatar: u.picture.thumbnail,
        }));
        dispatch(setMembers(users));
      });
  }, [dispatch]);

  const addTask = (task) => setTasks([...tasks, task]);

  return (
    <div className="flex h-screen">
        <Sidebar />
    <div className="p-4">
        {role === 'lead' ? (
          <>
          <div className="mb-6 paddingx-20">
            <TaskPieChart />
            </div>
            <TeamLeadView />
          </>
        ) : (
          <TeamMemberView />
        )}
      {/* <div className="grid gap-4 grid-cols-1 md:grid-cols-2 lg:grid-cols-3 mb-6">
        {members.map((m) => (
          <MemberCard key={m.id} member={m} />
        ))}
      </div>
      <TaskForm addTask={addTask} />
      <TaskList tasks={tasks} /> */}
    </div>
    </div>
  );
};

export default Dashboard;
