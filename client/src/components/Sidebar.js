// client/src/components/Sidebar.js

import React from 'react';
import { Link } from 'react-router-dom';
import './Sidebar.css';

const Sidebar = () => {
  return (
    <div className="sidebar">
      <div className="logo-container">
        <img src="/spark-icon.svg" alt="Walmart Logo" className="logo" />
        <span className="logo-text">Home</span>
      </div>
      <nav>
        <ul>
          <li>
            <Link to="/">Expiry Dashboard</Link>
          </li>
          <li>
            <Link to="/reorder">Reorder Suggestions</Link>
          </li>
          <li>
            <Link to="/add">Add Product</Link>
          </li>
        </ul>
      </nav>
    </div>
  );
};

export default Sidebar;
