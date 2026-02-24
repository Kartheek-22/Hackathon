import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';

const Dashboard = () => {
  const [credentials, setCredentials] = useState([]);
  const [stats, setStats] = useState({
    total: 0,
    verified: 0,
    pending: 0
  });

  useEffect(() => {
    fetchCredentials();
  }, []);

  const fetchCredentials = async () => {
    try {
      const studentId = localStorage.getItem('studentId');
      const response = await axios.get(`/api/credentials/student/${studentId}`);
      setCredentials(response.data.credentials);
      
      const stats = response.data.credentials.reduce((acc, cred) => {
        acc.total++;
        if (cred.status === 'issued') acc.verified++;
        if (cred.status === 'pending') acc.pending++;
        return acc;
      }, { total: 0, verified: 0, pending: 0 });
      
      setStats(stats);
    } catch (error) {
      console.error('Error fetching credentials:', error);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Student Wallet</h1>
        <p className="text-gray-600 mt-2">Manage your academic credentials securely</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-white p-6 rounded-lg shadow">
          <div className="text-sm text-gray-600">Total Credentials</div>
          <div className="text-3xl font-bold text-blue-600">{stats.total}</div>
        </div>
        <div className="bg-white p-6 rounded-lg shadow">
          <div className="text-sm text-gray-600">Verified</div>
          <div className="text-3xl font-bold text-green-600">{stats.verified}</div>
        </div>
        <div className="bg-white p-6 rounded-lg shadow">
          <div className="text-sm text-gray-600">Pending</div>
          <div className="text-3xl font-bold text-yellow-600">{stats.pending}</div>
        </div>
      </div>

      {/* Credentials List */}
      <div className="bg-white rounded-lg shadow">
        <div className="p-6 border-b border-gray-200">
          <h2 className="text-xl font-semibold">My Credentials</h2>
        </div>
        
        <div className="divide-y divide-gray-200">
          {credentials.length === 0 ? (
            <div className="p-8 text-center text-gray-500">
              <p>No credentials yet</p>
            </div>
          ) : (
            credentials.map((credential) => (
              <div key={credential._id} className="p-6 hover:bg-gray-50 transition">
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <h3 className="font-semibold text-lg">
                      {credential.encryptedData.major}
                    </h3>
                    <p className="text-sm text-gray-600">
                      {credential.institutionId?.name}
                    </p>
                    <div className="mt-2 flex items-center space-x-4 text-sm">
                      <span className={`px-2 py-1 rounded-full ${
                        credential.status === 'issued' 
                          ? 'bg-green-100 text-green-800'
                          : credential.status === 'pending'
                          ? 'bg-yellow-100 text-yellow-800'
                          : 'bg-red-100 text-red-800'
                      }`}>
                        {credential.status}
                      </span>
                      <span className="text-gray-500">
                        GPA: {credential.encryptedData.gpa}
                      </span>
                      <span className="text-gray-500">
                        Year: {credential.encryptedData.graduationYear}
                      </span>
                    </div>
                  </div>
                  
                  <div className="flex space-x-2">
                    <Link
                      to={`/credentials/${credential._id}`}
                      className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
                    >
                      View
                    </Link>
                    {credential.status === 'issued' && (
                      <Link
                        to={`/share/${credential._id}`}
                        className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700"
                      >
                        Share
                      </Link>
                    )}
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      {/* ZK Proof Info */}
      <div className="mt-8 bg-blue-50 border border-blue-200 rounded-lg p-6">
        <h3 className="font-semibold text-blue-900 mb-2">🔐 Privacy Protected</h3>
        <p className="text-sm text-blue-800">
          Your credentials are secured with zero-knowledge proofs. 
          You can prove your qualifications without revealing unnecessary personal information.
        </p>
      </div>
    </div>
  );
};

export default Dashboard;
