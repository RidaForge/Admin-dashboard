import React, { useState } from 'react';

function UserForm() {
  const [formData, setFormData] = useState({ name: '', email: '', role: 'User' });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Settings Updated! (Dummy)');
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label className="block text-gray-700 dark:text-gray-300">Name</label>
        <input
          type="text"
          name="name"
          value={formData.name}
          onChange={handleChange}
          className="w-full p-2 border rounded bg-white dark:bg-slate-700 text-gray-800 dark:text-white"
        />
      </div>
      <div>
        <label className="block text-gray-700 dark:text-gray-300">Email</label>
        <input
          type="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          className="w-full p-2 border rounded bg-white dark:bg-slate-700 text-gray-800 dark:text-white"
        />
      </div>
      <div>
        <label className="block text-gray-700 dark:text-gray-300">Role</label>
        <select
          name="role"
          value={formData.role}
          onChange={handleChange}
          className="w-full p-2 border rounded bg-white dark:bg-slate-700 text-gray-800 dark:text-white"
        >
          <option value="User">User</option>
          <option value="Admin">Admin</option>
        </select>
      </div>
      <button
        type="submit"
        className="bg-gradient-to-r from-indigo-500 to-purple-600 dark:from-cyan-500 dark:to-violet-600 text-white px-4 py-2 rounded hover:shadow-lg transition-shadow"
      >
        Save Settings
      </button>
    </form>
  );
}

export default UserForm;