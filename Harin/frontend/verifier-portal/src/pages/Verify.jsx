import React, { useState } from 'react';
import axios from 'axios';

const Verify = () => {
  const [credentialHash, setCredentialHash] = useState('');
  const [verificationResult, setVerificationResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleVerify = async (e) => {
    e.preventDefault();
    setLoading(true);
    setVerificationResult(null);

    try {
      const response = await axios.post('/api/verify/qr', {
        credentialHash
      });

      setVerificationResult(response.data);
    } catch (error) {
      setVerificationResult({
        success: false,
        error: error.response?.data?.error || error.message
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center">
              <h1 className="text-2xl font-bold text-purple-600">Verify Credential</h1>
            </div>
          </div>
        </div>
      </nav>

      <main className="max-w-3xl mx-auto py-6 sm:px-6 lg:px-8">
        <div className="bg-white shadow-md rounded-lg p-8">
          <form onSubmit={handleVerify} className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Credential Hash
              </label>
              <input
                type="text"
                value={credentialHash}
                onChange={(e) => setCredentialHash(e.target.value)}
                placeholder="0x..."
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500"
                required
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-2 px-4 bg-purple-600 text-white rounded-md hover:bg-purple-700 disabled:bg-gray-400 transition"
            >
              {loading ? 'Verifying...' : 'Verify Credential'}
            </button>
          </form>

          {verificationResult && (
            <div className={`mt-6 p-4 rounded-md ${
              verificationResult.success && verificationResult.isValid
                ? 'bg-green-50 border border-green-200'
                : 'bg-red-50 border border-red-200'
            }`}>
              <h3 className={`text-lg font-semibold mb-2 ${
                verificationResult.success && verificationResult.isValid
                  ? 'text-green-800'
                  : 'text-red-800'
              }`}>
                {verificationResult.success && verificationResult.isValid
                  ? '✓ Valid Credential'
                  : '✗ Invalid Credential'}
              </h3>
              
              {verificationResult.success && verificationResult.isValid ? (
                <div className="text-green-700 space-y-1">
                  <p><strong>Institution:</strong> {verificationResult.credential?.institution}</p>
                  <p><strong>Issued:</strong> {new Date(verificationResult.credential?.issuedAt).toLocaleDateString()}</p>
                  <p><strong>Status:</strong> {verificationResult.credential?.status}</p>
                </div>
              ) : (
                <p className="text-red-700">
                  {verificationResult.message || verificationResult.error || 'Credential not found or invalid'}
                </p>
              )}
            </div>
          )}

          <div className="mt-6 p-4 bg-blue-50 border border-blue-200 rounded-md">
            <h4 className="text-blue-800 font-semibold mb-2">How to verify:</h4>
            <ol className="text-blue-700 text-sm space-y-1 list-decimal list-inside">
              <li>Request the credential hash from the student</li>
              <li>Enter the hash in the field above</li>
              <li>Click "Verify Credential" to check authenticity</li>
            </ol>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Verify;
