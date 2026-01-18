import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useTheme } from '../context/ThemeContext.jsx';

function Sidebar() {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const { isDark } = useTheme();
  const location = useLocation();
  const menuItems = [
    { name: 'Dashboard', icon: '🏠', path: '/' },
    { name: 'Analytics', icon: '📊', path: '/analytics' },
    { name: 'Users', icon: '👥', path: '/users' },
    { name: 'Orders', icon: '📦', path: '/orders' },
    { name: 'Products', icon: '🛒', path: '/products' },
    { name: 'Settings', icon: '⚙️', path: '/settings' },
  ];

  return (
    <aside className={`h-screen ${isCollapsed ? 'w-16' : 'w-64'} bg-gradient-to-b from-indigo-950 to-purple-600 dark:from-cyan-950 dark:to-violet-600 text-white transition-all duration-300 shadow-lg`}>
      <div className="p-4 flex items-center justify-between">
        <h1 className={`font-bold text-xl ${isCollapsed ? 'hidden' : ''}`}>Admin Panel</h1>
        <button onClick={() => setIsCollapsed(!isCollapsed)} className="text-white hover:text-gray-200">
          {isCollapsed ? '▶' : '◀'}
        </button>
      </div>
      <nav className="mt-8">
        <ul className="space-y-2 px-4">
          {menuItems.map((item, index) => (
            <li key={index}>
              <Link
                to={item.path}
                className={`flex items-center p-3 rounded-lg transition-all ${
                  location.pathname === item.path
                    ? 'bg-white/20 shadow-lg'
                    : 'hover:bg-white/10'
                }`}
              >
                <span className="text-lg mr-3">{item.icon}</span>
                {!isCollapsed && <span>{item.name}</span>}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </aside>
  );
}

export default Sidebar;