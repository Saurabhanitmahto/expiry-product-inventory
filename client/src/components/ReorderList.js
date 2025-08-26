import React, { useState, useEffect } from 'react';
import axios from 'axios';

const ReorderList = () => {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetchReorderList();
  }, []);

  const fetchReorderList = async () => {
    try {
      const res = await axios.get('/api/reorder-suggestions');
      setProducts(res.data.data);
    } catch (err) {
      console.error('Error fetching reorder list:', err);
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
      <h2>Reorder Suggestions</h2>

      <table border="1" cellPadding="8" style={{ marginTop: "20px", borderCollapse: "collapse" }}>
        <thead>
          <tr>
            <th>Product ID</th>
            <th>Name</th>
            <th>Category</th>
            <th>Shelf ID</th>
            <th>Quantity</th>
            <th>Reorder Level</th>
          </tr>
        </thead>
        <tbody>
          {products.length > 0 ? (
            products.map((p) => (
              <tr key={p._id}>
                <td>{p.product_id}</td>
                <td>{p.name}</td>
                <td>{p.category}</td>
                <td>{p.shelf_id}</td>
                <td>{p.quantity}</td>
                <td>{p.reorder_level}</td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="6">No products need reordering.</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default ReorderList;
