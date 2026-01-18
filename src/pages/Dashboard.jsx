import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import StatCard from '../components/StatCard.jsx';
import Charts from '../components/Charts.jsx';
import DataTable from '../components/DataTable.jsx';
import { dummyData } from '../data/dummyData.js';

function Dashboard() {
  const statsRef = useRef();
  const chartsRef = useRef();
  const tableRef = useRef();

  useEffect(() => {
    const tl = gsap.timeline();
    tl.fromTo(statsRef.current.children, { y: 30, opacity: 0.8 }, { y: 0, opacity: 1, stagger: 0.1, duration: 0.6, ease: 'power2.out' })
      .fromTo(chartsRef.current, { y: 30, opacity: 0.8 }, { y: 0, opacity: 1, duration: 0.6, ease: 'power2.out' }, '-=0.4')
      .fromTo(tableRef.current, { y: 30, opacity: 0.8 }, { y: 0, opacity: 1, duration: 0.6, ease: 'power2.out' }, '-=0.4');
  }, []);

  return (
    <div className="space-y-6">
      {/* Stats Cards - Always Visible with Enhanced Colors */}
      <div ref={statsRef} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 opacity-100">
        {dummyData.stats.map((stat, index) => (
          <StatCard key={index} {...stat} />
        ))}
      </div>

      {/* Charts Section - Always Visible with Vibrant Colors */}
      <div
        ref={chartsRef}
        className="bg-gradient-to-br from-white via-indigo-50 to-purple-100 dark:from-slate-800 dark:via-cyan-900/30 dark:to-violet-900/30 rounded-lg shadow-lg p-6 glassmorphism hover:shadow-xl hover:shadow-indigo-500/30 dark:hover:shadow-cyan-500/30 transition-all duration-300 border border-indigo-200/60 dark:border-cyan-500/40 opacity-100"
      >
        <Charts data={dummyData} />
      </div>

      {/* Table Section - Always Visible with Different Vibrant Colors */}
      <div
        ref={tableRef}
        className="bg-gradient-to-br from-white via-purple-50 to-indigo-100 dark:from-slate-800 dark:via-violet-900/30 dark:to-cyan-900/30 rounded-lg shadow-lg p-6 glassmorphism hover:shadow-xl hover:shadow-purple-500/30 dark:hover:shadow-violet-500/30 transition-all duration-300 border border-purple-200/60 dark:border-violet-500/40 opacity-100"
      >
        <h3 className="text-xl font-semibold mb-4 text-purple-800 dark:text-violet-300 drop-shadow-sm">Recent Transactions</h3>
        <DataTable data={dummyData.transactions} columns={['Id', 'Customer', 'Amount', 'Status']} />
      </div>
    </div>
  );
}

export default Dashboard;