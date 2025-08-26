import React, { useEffect, useState } from 'react';
import axios from 'axios';

const ExpiryAlertsTable = () => {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    const fetchExpiringProducts = async () => {
      try {
        const res = await axios.get('http://localhost:5000/api/expiry-alerts?days=7');
        setProducts(res.data.data);
      } catch (err) {
        console.error('Error fetching expiry alerts:', err);
      }
    };
    fetchExpiringProducts();
  }, []);

  return (
    <div>
      <h2>Soon Expiring Products (next 7 days)</h2>
      <table>
        <thead>
          <tr>
            <th>Product ID</th>
            <th>Name</th>
            <th>Shelf ID</th>
            <th>Expiry Date</th>
          </tr>
        </thead>
        <tbody>
          {products.map((p) => (
            <tr key={p._id}>
              <td>{p.product_id}</td>
              <td>{p.name}</td>
              <td>{p.shelf_id}</td>
              <td>{new Date(p.expiry_date).toLocaleDateString()}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default ExpiryAlertsTable;
