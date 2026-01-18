import React from 'react';
import ThemeToggle from './ThemeToggle.jsx';

function Navbar() {
  return (
    <header className="bg-white dark:bg-slate-800 shadow-lg p-4 flex justify-between items-center glassmorphism">
      <h2 className="text-2xl font-semibold text-gray-800 dark:text-white">Dashboard</h2>
      <div className="flex items-center space-x-4">
        <ThemeToggle />
        <div className="flex items-center space-x-2">
          <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQOKDOMHCVBcldVWtgi7sL2Nd3_zjrEusszAQ&s" alt="Avatar" className="w-10 h-10 rounded-full" />
          <span className="text-gray-800 dark:text-white">Admin Dashboard</span>
        </div>
      </div>
    </header>
  );
}

export default Navbar;
