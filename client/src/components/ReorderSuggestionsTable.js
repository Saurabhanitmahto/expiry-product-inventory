// client/src/components/ReorderSuggestionsTable.js

import React, { useEffect, useState } from 'react';
import axios from 'axios';

const ReorderSuggestionsTable = () => {
  const [items, setItems] = useState([]);

  useEffect(() => {
    fetchReorderSuggestions();
  }, []);

  const fetchReorderSuggestions = async () => {
    try {
      const res = await axios.get('/api/reorder-suggestions');
      setItems(res.data.data);
    } catch (err) {
      console.error('Error fetching reorder suggestions:', err);
    }
  };

  return (
    <div className="p-6">
      <h2 className="text-2xl font-semibold mb-4 text-gray-800">
        Reorder Suggestions
      </h2>
      <div className="overflow-x-auto rounded-2xl shadow-md">
        <table className="min-w-full text-sm text-left text-gray-700 bg-white">
          <thead className="bg-gradient-to-r from-indigo-500 to-purple-500 text-white">
            <tr>
              <th scope="col" className="px-6 py-3 font-medium">Product ID</th>
              <th scope="col" className="px-6 py-3 font-medium">Name</th>
              <th scope="col" className="px-6 py-3 font-medium">Quantity</th>
              <th scope="col" className="px-6 py-3 font-medium">Reorder Level</th>
            </tr>
          </thead>
          <tbody>
            {items.length > 0 ? (
              items.map((item, idx) => (
                <tr
                  key={item._id}
                  className={`border-b hover:bg-indigo-50 transition ${
                    idx % 2 === 0 ? 'bg-gray-50' : 'bg-white'
                  }`}
                >
                  <td className="px-6 py-4">{item.product_id}</td>
                  <td className="px-6 py-4 font-semibold text-gray-800">
                    {item.name}
                  </td>
                  <td className="px-6 py-4">{item.quantity}</td>
                  <td
                    className={`px-6 py-4 font-medium ${
                      item.quantity <= item.reorder_level
                        ? 'text-red-500'
                        : 'text-green-600'
                    }`}
                  >
                    {item.reorder_level}
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="4" className="px-6 py-4 text-center text-gray-500">
                  No reorder suggestions found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ReorderSuggestionsTable;
