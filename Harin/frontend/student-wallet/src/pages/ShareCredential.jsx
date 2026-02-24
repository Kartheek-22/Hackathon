import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import QRCode from 'qrcode.react';
import axios from 'axios';

const ShareCredential = () => {
  const { id } = useParams();
  const [credential, setCredential] = useState(null);
  const [qrCode, setQrCode] = useState('');
  const [proofType, setProofType] = useState('full');
  const [minGPA, setMinGPA] = useState(3.0);
  const [loading, setLoading] = useState(false);
  const [proof, setProof] = useState(null);

  useEffect(() => {
    fetchCredential();
    generateQRCode();
  }, [id]);

  const fetchCredential = async () => {
    try {
      const response = await axios.get(`/api/credentials/${id}`);
      setCredential(response.data.credential);
    } catch (error) {
      console.error('Error fetching credential:', error);
    }
  };

  const generateQRCode = async () => {
    try {
      const response = await axios.post('/api/verify/generate-qr', {
        credentialId: id
      });
      setQrCode(response.data.qrCode);
    } catch (error) {
      console.error('Error generating QR code:', error);
    }
  };

  const generateProof = async () => {
    setLoading(true);
    try {
      const endpoint = proofType === 'selective' 
        ? '/api/proofs/selective'
        : '/api/proofs/generate';
      
      const payload = {
        credentialId: id,
        ...(proofType === 'selective' && { minGPA })
      };

      const response = await axios.post(endpoint, payload);
      setProof(response.data.proof);
      alert('Proof generated successfully!');
    } catch (error) {
      console.error('Error generating proof:', error);
      alert('Failed to generate proof');
    } finally {
      setLoading(false);
    }
  };

  if (!credential) {
    return <div className="p-8 text-center">Loading...</div>;
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8">Share Credential</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* QR Code */}
        <div className="bg-white p-6 rounded-lg shadow">
          <h2 className="text-xl font-semibold mb-4">Quick Share</h2>
          {qrCode && (
            <div className="flex flex-col items-center">
              <img src={qrCode} alt="QR Code" className="w-64 h-64" />
              <p className="text-sm text-gray-600 mt-4 text-center">
                Scan this QR code to verify the credential
              </p>
            </div>
          )}
        </div>

        {/* ZK Proof Options */}
        <div className="bg-white p-6 rounded-lg shadow">
          <h2 className="text-xl font-semibold mb-4">Generate ZK Proof</h2>
          
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Proof Type
              </label>
              <select
                value={proofType}
                onChange={(e) => setProofType(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md"
              >
                <option value="full">Full Verification</option>
                <option value="selective">Selective Disclosure</option>
              </select>
            </div>

            {proofType === 'selective' && (
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Minimum GPA to Prove
                </label>
                <input
                  type="number"
                  step="0.1"
                  min="0"
                  max="4"
                  value={minGPA}
                  onChange={(e) => setMinGPA(parseFloat(e.target.value))}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md"
                />
                <p className="text-sm text-gray-500 mt-1">
                  Prove GPA ≥ {minGPA} without revealing exact value
                </p>
              </div>
            )}

            <button
              onClick={generateProof}
              disabled={loading}
              className="w-full px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 disabled:bg-gray-400"
            >
              {loading ? 'Generating...' : 'Generate Proof'}
            </button>

            {proof && (
              <div className="mt-4 p-4 bg-green-50 border border-green-200 rounded-md">
                <p className="text-sm text-green-800 font-semibold">
                  ✓ Proof generated successfully!
                </p>
                <p className="text-xs text-green-700 mt-2">
                  You can now share this proof with verifiers
                </p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Credential Info */}
      <div className="mt-8 bg-white p-6 rounded-lg shadow">
        <h2 className="text-xl font-semibold mb-4">Credential Details</h2>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <span className="text-sm text-gray-600">Institution:</span>
            <p className="font-semibold">{credential.institutionId?.name}</p>
          </div>
          <div>
            <span className="text-sm text-gray-600">Degree:</span>
            <p className="font-semibold">{credential.encryptedData.degree}</p>
          </div>
          <div>
            <span className="text-sm text-gray-600">Major:</span>
            <p className="font-semibold">{credential.encryptedData.major}</p>
          </div>
          <div>
            <span className="text-sm text-gray-600">Status:</span>
            <p className="font-semibold capitalize">{credential.status}</p>
          </div>
        </div>
      </div>

      {/* Privacy Notice */}
      <div className="mt-8 bg-purple-50 border border-purple-200 rounded-lg p-6">
        <h3 className="font-semibold text-purple-900 mb-2">🔐 Privacy Protection</h3>
        <ul className="text-sm text-purple-800 space-y-1">
          <li>• Full verification proves all credential details are valid</li>
          <li>• Selective disclosure lets you prove specific attributes only</li>
          <li>• No personal data is revealed during verification</li>
          <li>• Cryptographic proofs ensure authenticity</li>
        </ul>
      </div>
    </div>
  );
};

export default ShareCredential;
