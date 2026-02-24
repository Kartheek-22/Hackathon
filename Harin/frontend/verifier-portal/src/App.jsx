import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Dashboard from './pages/Dashboard';
import Verify from './pages/Verify';
import VerificationHistory from './pages/VerificationHistory';
import Login from './pages/Login';

function App() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/" element={<Dashboard />} />
        <Route path="/verify" element={<Verify />} />
        <Route path="/history" element={<VerificationHistory />} />
      </Routes>
    </div>
  );
}

export default App;
