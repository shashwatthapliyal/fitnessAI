import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const data = [
  { day: 'Mon', calories: 1200 },
  { day: 'Tue', calories: 1350 },
  { day: 'Wed', calories: 1100 },
  { day: 'Thu', calories: 1400 },
  { day: 'Fri', calories: 1250 },
  { day: 'Sat', calories: 1500 },
  { day: 'Sun', calories: 1300 },
];

const CaloriesChart = () => {
  return (
    <div className="h-64">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="day" />
          <YAxis />
          <Tooltip />
          <Line
            type="monotone"
            dataKey="calories"
            stroke="#3B82F6"
            strokeWidth={2}
            dot={{ fill: '#3B82F6' }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};

export default CaloriesChart;