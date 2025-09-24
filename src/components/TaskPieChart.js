import React from 'react';
import { useSelector } from 'react-redux';
import { PieChart, Pie, Cell, Legend, Tooltip } from 'recharts';

const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042'];

const TaskPieChart = () => {
  const tasks = useSelector(state => state.tasks);

  const data = [
    { name: 'Not Started', value: tasks.filter(t => t.progress === 0).length },
    { name: 'In Progress', value: tasks.filter(t => t.progress > 0 && t.progress < 100).length },
    { name: 'Completed', value: tasks.filter(t => t.progress === 100).length },
  ];

  return (
    <div className="bg-white p-4 rounded shadow w-full md:w-1/2">
      <h2 className="text-xl font-bold mb-4">Team Task Progress</h2>
      <PieChart width={300} height={300}>
        <Pie
          data={data}
          dataKey="value"
          nameKey="name"
          cx="50%"
          cy="50%"
          outerRadius={80}
          fill="#8884d8"
          label
        >
          {data.map((entry, index) => (
            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
          ))}
        </Pie>
        <Legend />
        <Tooltip />
      </PieChart>
    </div>
  );
};

export default TaskPieChart;
