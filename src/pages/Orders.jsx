import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import DataTable from '../components/DataTable.jsx';
import { dummyData } from '../data/dummyData.js';

function Orders() {
  const tableRef = useRef();
  const detailsRef = useRef();

  useEffect(() => {
    const tl = gsap.timeline();
    tl.fromTo(tableRef.current, { y: 30, opacity: 0.8 }, { y: 0, opacity: 1, duration: 0.6, ease: 'power2.out' })
      .fromTo(detailsRef.current, { y: 30, opacity: 0.8 }, { y: 0, opacity: 1, duration: 0.6, ease: 'power2.out' }, '-=0.4');
  }, []);

  return (
    <div className="space-y-6">
      {/* Order Management Section - Always Visible with Vibrant Colors */}
      <div
        ref={tableRef}
        className="bg-gradient-to-br from-white via-indigo-50 to-purple-100 dark:from-slate-800 dark:via-cyan-900/30 dark:to-violet-900/30 rounded-lg shadow-lg p-6 glassmorphism hover:shadow-xl hover:shadow-indigo-500/30 dark:hover:shadow-cyan-500/30 transition-all duration-300 border border-indigo-200/60 dark:border-cyan-500/40 opacity-100"
      >
        <h3 className="text-xl font-semibold mb-4 text-indigo-800 dark:text-cyan-300 drop-shadow-sm">Order Management</h3>
        <DataTable data={dummyData.orders} columns={['Id', 'Customer', 'Product', 'Amount', 'Status']} />
      </div>

      {/* Order Details Section - Always Visible with Different Vibrant Colors */}
      <div
        ref={detailsRef}
        className="bg-gradient-to-br from-white via-purple-50 to-indigo-100 dark:from-slate-800 dark:via-violet-900/30 dark:to-cyan-900/30 rounded-lg shadow-lg p-6 glassmorphism hover:shadow-xl hover:shadow-purple-500/30 dark:hover:shadow-violet-500/30 transition-all duration-300 border border-purple-200/60 dark:border-violet-500/40 opacity-100"
      >
        <h3 className="text-xl font-semibold mb-4 text-purple-800 dark:text-violet-300 drop-shadow-sm">Order Details</h3>
        <div className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-gray-700 dark:text-gray-200 font-medium">Order ID</label>
              <input
                type="text"
                className="w-full p-2 border rounded bg-white dark:bg-slate-700 text-gray-800 dark:text-white border-gray-300 dark:border-slate-600 focus:ring-indigo-500 dark:focus:ring-cyan-500"
                placeholder="Enter Order ID"
              />
            </div>
            <div>
              <label className="block text-gray-700 dark:text-gray-200 font-medium">Status Update</label>
              <select className="w-full p-2 border rounded bg-white dark:bg-slate-700 text-gray-800 dark:text-white border-gray-300 dark:border-slate-600 focus:ring-indigo-500 dark:focus:ring-cyan-500">
                <option>Completed</option>
                <option>Pending</option>
                <option>Failed</option>
              </select>
            </div>
          </div>
          <button
            type="button"
            className="bg-gradient-to-r from-indigo-500 to-purple-600 dark:from-cyan-500 dark:to-violet-600 text-white px-4 py-2 rounded hover:shadow-lg hover:shadow-indigo-500/50 dark:hover:shadow-cyan-500/50 transition-all duration-300"
          >
            Update Order
          </button>
        </div>
        <p className="text-sm text-gray-600 dark:text-gray-400 mt-4 font-medium">View and update order details here. (Dummy form)</p>
      </div>
    </div>
  );
}

export default Orders;