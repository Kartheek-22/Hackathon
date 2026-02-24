import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Dashboard from './pages/Dashboard';
import IssueCredential from './pages/IssueCredential';
import CredentialList from './pages/CredentialList';
import Login from './pages/Login';
import Register from './pages/Register';

function App() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/" element={<Dashboard />} />
        <Route path="/issue" element={<IssueCredential />} />
        <Route path="/credentials" element={<CredentialList />} />
      </Routes>
    </div>
  );
}

export default App;
