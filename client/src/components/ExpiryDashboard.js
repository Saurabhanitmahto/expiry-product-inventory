// client/src/components/ExpiryDashboard.js

import React, { useState, useEffect } from 'react';
import axios from 'axios';
import ReorderSuggestionsTable from './ReorderSuggestionsTable';
import Title from './Title';
import './ExpiryDashboard.css';

const ExpiryDashboard = () => {
  const [products, setProducts] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [editingData, setEditingData] = useState({});
  const [days, setDays] = useState(7);

  useEffect(() => {
    fetchExpiryAlerts();
  }, [days]);

  const fetchExpiryAlerts = async () => {
    try {
      const res = await axios.get(`/api/expiry-alerts?days=${days}`);
      setProducts(res.data.data);
    } catch (err) {
      console.error('Error fetching expiry alerts:', err);
    }
  };

  const handleEdit = (product) => {
    setEditingId(product._id);
    setEditingData(product);
  };

  const handleEditChange = (e) => {
    setEditingData({ ...editingData, [e.target.name]: e.target.value });
  };

  const handleUpdateSubmit = async () => {
    try {
      await axios.put(`/api/update-product/${editingId}`, editingData);
      alert('✅ Product updated successfully');
      setEditingId(null);
      fetchExpiryAlerts();
    } catch (err) {
      console.error('Error updating product:', err);
      alert('❌ Error updating product');
    }
  };

  const handleDelete = async (id) => {
    try {
      await axios.delete(`/api/products/${id}`);
      alert('🗑️ Product deleted successfully');
      fetchExpiryAlerts();
    } catch (err) {
      console.error('Error deleting product:', err);
      alert('❌ Error deleting product');
    }
  };

  return (
    <>
      <Title>Expiry Alerts | Inventory Dashboard</Title>

      <div className="dashboard-container">
        <h2>Expiry Alerts Dashboard</h2>

        {/* Days filter */}
        <div className="dashboard-filter">
          <label>
            Show products expiring in next
            <input
              type="number"
              value={days}
              onChange={(e) => setDays(e.target.value)}
            />
            days
          </label>
        </div>

        {/* Expiry Alerts Table */}
        <div className="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>Product ID</th>
                <th>Name</th>
                <th>Category</th>
                <th>Shelf ID</th>
                <th>Expiry Date</th>
                <th>Quantity</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {products.length > 0 ? (
                products.map((p) => (
                  <tr key={p._id}>
                    {editingId === p._id ? (
                      <>
                        <td>
                          <input
                            name="product_id"
                            value={editingData.product_id}
                            onChange={handleEditChange}
                          />
                        </td>
                        <td>
                          <input
                            name="name"
                            value={editingData.name}
                            onChange={handleEditChange}
                          />
                        </td>
                        <td>
                          <input
                            name="category"
                            value={editingData.category}
                            onChange={handleEditChange}
                          />
                        </td>
                        <td>
                          <input
                            name="shelf_id"
                            value={editingData.shelf_id}
                            onChange={handleEditChange}
                          />
                        </td>
                        <td>
                          <input
                            type="date"
                            name="expiry_date"
                            value={editingData.expiry_date.split('T')[0]}
                            onChange={handleEditChange}
                          />
                        </td>
                        <td>
                          <input
                            name="quantity"
                            value={editingData.quantity}
                            onChange={handleEditChange}
                          />
                        </td>
                        <td>
                          <button
                            className="update-btn"
                            onClick={handleUpdateSubmit}
                          >
                            ✅ Update
                          </button>
                          <button
                            className="cancel-btn"
                            onClick={() => setEditingId(null)}
                          >
                            ❌ Cancel
                          </button>
                        </td>
                      </>
                    ) : (
                      <>
                        <td>{p.product_id}</td>
                        <td>{p.name}</td>
                        <td>{p.category}</td>
                        <td>{p.shelf_id}</td>
                        <td>{new Date(p.expiry_date).toLocaleDateString()}</td>
                        <td>{p.quantity}</td>
                        <td>
                          <button
                            className="edit-btn"
                            onClick={() => handleEdit(p)}
                          >
                            ✏️ Edit
                          </button>
                          <button
                            className="delete-btn"
                            onClick={() => handleDelete(p._id)}
                          >
                            🗑️ Delete
                          </button>
                        </td>
                      </>
                    )}
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="7" className="no-data">
                    No products expiring soon.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Reorder Suggestions Table */}
        <div style={{ marginTop: '40px', width: '100%' }}>
          <ReorderSuggestionsTable />
        </div>
      </div>
    </>
  );
};

export default ExpiryDashboard;
