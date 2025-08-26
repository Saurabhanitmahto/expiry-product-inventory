// client/src/components/AddProductForm.js

import React, { useState } from 'react';
import axios from 'axios';

const AddProductForm = () => {
  const [formData, setFormData] = useState({
    product_id: '',
    name: '',
    category: '',
    shelf_id: '',
    expiry_date: '',
    quantity: '',
    reorder_level: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    // If number field, store as number
    setFormData({
      ...formData,
      [name]: name === 'quantity' || name === 'reorder_level' ? Number(value) : value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post('/api/add-product', formData);
      alert('✅ Product added successfully!');
      // Reset form
      setFormData({
        product_id: '',
        name: '',
        category: '',
        shelf_id: '',
        expiry_date: '',
        quantity: '',
        reorder_level: ''
      });
    } catch (err) {
      console.error('Error adding product:', err);
      alert('❌ Error adding product');
    }
  };

  const getInputType = (field) => {
    if (field === 'expiry_date') return 'date';
    if (field === 'quantity' || field === 'reorder_level') return 'number';
    return 'text';
  };

  const getPlaceholder = (field) => {
    return field.replace('_', ' ').replace(/\b\w/g, c => c.toUpperCase());
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
      <h2>Add New Product</h2>
      <form onSubmit={handleSubmit}>
        {Object.keys(formData).map((field) => (
          <div key={field} style={{ marginBottom: '1rem' }}>
            <label>{getPlaceholder(field)}: </label>
            <input
              type={getInputType(field)}
              name={field}
              value={formData[field]}
              onChange={handleChange}
              required
              placeholder={getPlaceholder(field)}
            />
          </div>
        ))}
        <button type="submit">Add Product</button>
      </form>
    </div>
  );
};

export default AddProductForm;
