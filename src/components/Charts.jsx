import React from 'react';
import { LineChart, Line, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

function Charts({ data }) {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <div>
        <h4 className="text-lg font-semibold mb-4 text-gray-800 dark:text-white">Revenue Trend</h4>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={data.revenueTrend}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="month" />
            <YAxis />
            <Tooltip />
            <Line type="monotone" dataKey="value" stroke="#8884d8" strokeWidth={2} />
          </LineChart>
        </ResponsiveContainer>
      </div>
      <div>
        <h4 className="text-lg font-semibold mb-4 text-gray-800 dark:text-white">Monthly Orders</h4>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={data.monthlyOrders}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="month" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="value" fill="#82ca9d" />
          </BarChart>
        </ResponsiveContainer>
      </div>
      <div className="col-span-1 lg:col-span-2">
        <h4 className="text-lg font-semibold mb-4 text-gray-800 dark:text-white">User Distribution</h4>
        <ResponsiveContainer width="100%" height={300}>
          <PieChart>
            <Pie data={data.userDistribution} cx="50%" cy="50%" outerRadius={80} fill="#8884d8" dataKey="value">
              {data.userDistribution.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.fill} />
              ))}
            </Pie>
            <Tooltip />
            <Legend />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

export default Charts;