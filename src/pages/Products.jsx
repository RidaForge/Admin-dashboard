import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import DataTable from '../components/DataTable.jsx';
import { dummyData } from '../data/dummyData.js';

function Products() {
  const tableRef = useRef();
  const addRef = useRef();

  useEffect(() => {
    const tl = gsap.timeline();
    tl.fromTo(tableRef.current, { y: 30, opacity: 0.8 }, { y: 0, opacity: 1, duration: 0.6, ease: 'power2.out' })
      .fromTo(addRef.current, { y: 30, opacity: 0.8 }, { y: 0, opacity: 1, duration: 0.6, ease: 'power2.out' }, '-=0.4');
  }, []);

  return (
    <div className="space-y-6">
      {/* Product Inventory Section - Always Visible with Vibrant Colors */}
      <div
        ref={tableRef}
        className="bg-gradient-to-br from-white via-indigo-50 to-purple-100 dark:from-slate-800 dark:via-cyan-900/30 dark:to-violet-900/30 rounded-lg shadow-lg p-6 glassmorphism hover:shadow-xl hover:shadow-indigo-500/30 dark:hover:shadow-cyan-500/30 transition-all duration-300 border border-indigo-200/60 dark:border-cyan-500/40 opacity-100"
      >
        <h3 className="text-xl font-semibold mb-4 text-indigo-800 dark:text-cyan-300 drop-shadow-sm">Product Inventory</h3>
        <DataTable data={dummyData.products} columns={['Id', 'Name', 'Price', 'Stock', 'Category']} />
      </div>

      {/* Add New Product Section - Always Visible with Different Vibrant Colors */}
      <div
        ref={addRef}
        className="bg-gradient-to-br from-white via-purple-50 to-indigo-100 dark:from-slate-800 dark:via-violet-900/30 dark:to-cyan-900/30 rounded-lg shadow-lg p-6 glassmorphism hover:shadow-xl hover:shadow-purple-500/30 dark:hover:shadow-violet-500/30 transition-all duration-300 border border-purple-200/60 dark:border-violet-500/40 opacity-100"
      >
        <h3 className="text-xl font-semibold mb-4 text-purple-800 dark:text-violet-300 drop-shadow-sm">Add New Product</h3>
        <form className="space-y-4">
          <div>
            <label className="block text-gray-700 dark:text-gray-200 font-medium">Product Name</label>
            <input
              type="text"
              className="w-full p-2 border rounded bg-white dark:bg-slate-700 text-gray-800 dark:text-white border-gray-300 dark:border-slate-600 focus:ring-indigo-500 dark:focus:ring-cyan-500"
              placeholder="Enter product name"
            />
          </div>
          <div>
            <label className="block text-gray-700 dark:text-gray-200 font-medium">Price</label>
            <input
              type="text"
              className="w-full p-2 border rounded bg-white dark:bg-slate-700 text-gray-800 dark:text-white border-gray-300 dark:border-slate-600 focus:ring-indigo-500 dark:focus:ring-cyan-500"
              placeholder="Enter price"
            />
          </div>
          <div>
            <label className="block text-gray-700 dark:text-gray-200 font-medium">Stock</label>
            <input
              type="number"
              className="w-full p-2 border rounded bg-white dark:bg-slate-700 text-gray-800 dark:text-white border-gray-300 dark:border-slate-600 focus:ring-indigo-500 dark:focus:ring-cyan-500"
              placeholder="Enter stock quantity"
            />
          </div>
          <button
            type="submit"
            className="bg-gradient-to-r from-indigo-500 to-purple-600 dark:from-cyan-500 dark:to-violet-600 text-white px-4 py-2 rounded hover:shadow-lg hover:shadow-indigo-500/50 dark:hover:shadow-cyan-500/50 transition-all duration-300"
          >
            Add Product
          </button>
        </form>
        <p className="text-sm text-gray-600 dark:text-gray-400 mt-4 font-medium">Add new products to your inventory. (Dummy form)</p>
      </div>
    </div>
  );
}

export default Products;