import React from 'react';
import { Link } from 'react-router-dom';
import './Navbar.css';

const Navbar = () => {
  return (
    <nav className="navbar">
      <Link to="/">
        <img src="/Walmart-logo.png" alt="Walmart Logo" className="logo" />
      </Link>
      <div className="nav-links">
        <Link to="/expiry-dashboard">Expiry Dashboard</Link>
        <Link to="/add-product">Add Product</Link>
        <Link to="/reorder-suggestions">Reorder Suggestions</Link>
      </div>
    </nav>
  );
};

export default Navbar;
