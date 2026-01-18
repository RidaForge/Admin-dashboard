import React from 'react';

function StatCard({ title, value, icon, change }) {
  return (
    <div className="bg-white dark:bg-slate-800 p-6 rounded-lg shadow-lg glassmorphism hover:shadow-xl transition-shadow">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-gray-600 dark:text-gray-300">{title}</p>
          <p className="text-2xl font-bold text-gray-800 dark:text-white">{value}</p>
          <p className="text-green-500">{change}</p>
        </div>
        <div className="text-4xl">{icon}</div>
      </div>
    </div>
  );
}

export default StatCard;