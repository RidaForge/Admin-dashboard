import React from 'react';

function DataTable({ data, columns }) {
  return (
    <table className="w-full text-left">
      <thead>
        <tr className="border-b border-gray-200 dark:border-slate-700">
          {columns.map((col, index) => (
            <th key={index} className="py-2 text-gray-800 dark:text-white">{col}</th>
          ))}
        </tr>
      </thead>
      <tbody>
        {data.map((row, index) => (
          <tr key={index} className="border-b border-gray-100 dark:border-slate-600">
            {columns.map((col, colIndex) => (
              <td key={colIndex} className="py-2 text-gray-700 dark:text-gray-300">
                {col === 'Status' ? (
                  <span
                    className={`px-2 py-1 rounded-full text-xs ${
                      row[col.toLowerCase()] === 'Completed' || row[col.toLowerCase()] === 'Active'
                        ? 'bg-green-100 text-green-800'
                        : row[col.toLowerCase()] === 'Pending' || row[col.toLowerCase()] === 'Inactive'
                        ? 'bg-yellow-100 text-yellow-800'
                        : 'bg-red-100 text-red-800'
                    }`}
                  >
                    {row[col.toLowerCase()]}
                  </span>
                ) : (
                  row[col.toLowerCase()]
                )}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default DataTable;