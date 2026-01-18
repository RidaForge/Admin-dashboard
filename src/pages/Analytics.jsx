import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import Charts from '../components/Charts.jsx';
import { dummyData } from '../data/dummyData.js';

function Analytics() {
  const chartsRef = useRef();

  useEffect(() => {
    gsap.from(chartsRef.current, { y: 50, opacity: 0, duration: 0.5 });
  }, []);

  return (
    <div className="space-y-6">
      <div ref={chartsRef} className="bg-white dark:bg-slate-800 rounded-lg shadow-lg p-6 glassmorphism">
        <h3 className="text-xl font-semibold mb-4 text-gray-800 dark:text-white">Analytics Overview</h3>
        <Charts data={dummyData} />
      </div>
    </div>
  );
}

export default Analytics;