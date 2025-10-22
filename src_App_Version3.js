import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Login from './pages/Login';
import Home from './pages/Home';
import Sidebar from './components/Sidebar';
// Import các page khác

function App() {
  const isAdmin = true; // Đọc từ token hoặc context
  return (
    <Router>
      <Sidebar isAdmin={isAdmin} />
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/" element={<Home />} />
        {/* Các route khác */}
      </Routes>
    </Router>
  );
}

export default App;