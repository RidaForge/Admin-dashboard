import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import UserForm from '../components/UserForm.jsx';

function Settings() {
  const formRef = useRef();
  const prefsRef = useRef();

  useEffect(() => {
    const tl = gsap.timeline();
    tl.fromTo(formRef.current, { y: 30, opacity: 0.8 }, { y: 0, opacity: 1, duration: 0.6, ease: 'power2.out' })
      .fromTo(prefsRef.current, { y: 30, opacity: 0.8 }, { y: 0, opacity: 1, duration: 0.6, ease: 'power2.out' }, '-=0.4');
  }, []);

  return (
    <div className="space-y-6">
      {/* User Settings Section - Always Visible with Vibrant Colors */}
      <div
        ref={formRef}
        className="bg-gradient-to-br from-white via-indigo-50 to-purple-100 dark:from-slate-800 dark:via-cyan-900/30 dark:to-violet-900/30 rounded-lg shadow-lg p-6 glassmorphism hover:shadow-xl hover:shadow-indigo-500/30 dark:hover:shadow-cyan-500/30 transition-all duration-300 border border-indigo-200/60 dark:border-cyan-500/40 opacity-100"
      >
        <h3 className="text-xl font-semibold mb-4 text-indigo-800 dark:text-cyan-300 drop-shadow-sm">User Settings</h3>
        <UserForm />
      </div>

      {/* System Preferences Section - Always Visible with Different Vibrant Colors */}
      <div
        ref={prefsRef}
        className="bg-gradient-to-br from-white via-purple-50 to-indigo-100 dark:from-slate-800 dark:via-violet-900/30 dark:to-cyan-900/30 rounded-lg shadow-lg p-6 glassmorphism hover:shadow-xl hover:shadow-purple-500/30 dark:hover:shadow-violet-500/30 transition-all duration-300 border border-purple-200/60 dark:border-violet-500/40 opacity-100"
      >
        <h3 className="text-xl font-semibold mb-4 text-purple-800 dark:text-violet-300 drop-shadow-sm">System Preferences</h3>
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-gray-700 dark:text-gray-200 font-medium">Enable Notifications</span>
            <input type="checkbox" className="w-5 h-5 text-indigo-600 dark:text-cyan-400 bg-gray-100 dark:bg-slate-700 border-gray-300 dark:border-slate-600 rounded focus:ring-indigo-500 dark:focus:ring-cyan-500" />
          </div>
          <div className="flex items-center justify-between">
            <span className="text-gray-700 dark:text-gray-200 font-medium">Dark Mode Auto-Switch</span>
            <input type="checkbox" className="w-5 h-5 text-indigo-600 dark:text-cyan-400 bg-gray-100 dark:bg-slate-700 border-gray-300 dark:border-slate-600 rounded focus:ring-indigo-500 dark:focus:ring-cyan-500" />
          </div>
          <div className="flex items-center justify-between">
            <span className="text-gray-700 dark:text-gray-200 font-medium">Two-Factor Authentication</span>
            <input type="checkbox" className="w-5 h-5 text-indigo-600 dark:text-cyan-400 bg-gray-100 dark:bg-slate-700 border-gray-300 dark:border-slate-600 rounded focus:ring-indigo-500 dark:focus:ring-cyan-500" />
          </div>
        </div>
        <p className="text-sm text-gray-600 dark:text-gray-400 mt-4 font-medium">Customize your preferences for a better experience. (Dummy toggles)</p>
      </div>
    </div>
  );
}

export default Settings;