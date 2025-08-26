import React, { useState } from 'react';
import axios from 'axios';

const EditProductForm = ({ product, onClose, onUpdate }) => {
  const [formData, setFormData] = useState({
    ...product,
    expiry_date: product.expiry_date ? product.expiry_date.slice(0,10) : ''
  });

  const handleChange = (e) => {
    setFormData({...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.put(`http://localhost:5000/api/products/${product._id}`, formData);
      alert('Product updated successfully!');
      onUpdate();
      onClose();
    } catch (err) {
      console.error('Error updating product:', err);
      alert('Error updating product');
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
      <h2>Edit Product</h2>
      <form onSubmit={handleSubmit}>
        {Object.keys(formData).map((field) => (
          <div key={field}>
            <label>{field}: </label>
            <input
              type={field === "expiry_date" ? "date" : "text"}
              name={field}
              value={formData[field]}
              onChange={handleChange}
              required
            />
          </div>
        ))}
        <button type="submit">Update Product</button>
        <button type="button" onClick={onClose}>Cancel</button>
      </form>
    </div>
  );
};

export default EditProductForm;
