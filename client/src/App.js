import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import HomePage from './components/HomePage';
import ExpiryDashboard from './components/ExpiryDashboard';
import AddProductForm from './components/AddProductForm';
import ReorderSuggestionsTable from './components/ReorderSuggestionsTable';

function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/expiry-dashboard" element={<ExpiryDashboard />} />
        <Route path="/add-product" element={<AddProductForm />} />
        <Route path="/reorder-suggestions" element={<ReorderSuggestionsTable />} />
      </Routes>
    </Router>
  );
}

export default App;
