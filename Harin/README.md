# ZK-Proof Academic Credential Verification System

A decentralized, privacy-preserving academic credential verification system using Zero-Knowledge Proofs, blockchain technology, and modern web frameworks.

## 🎯 Problem Statement

Academic credential verification is:
- ❌ Time-consuming and costly
- ❌ Prone to fraud and manipulation
- ❌ Relies on centralized systems
- ❌ Compromises student privacy

## ✅ Solution

A **Zero-Knowledge Proof** based system that enables:
- ✅ Instant credential verification
- ✅ Privacy-preserving selective disclosure
- ✅ Decentralized verification (no single authority)
- ✅ Tamper-proof blockchain records
- ✅ Student-controlled data sharing

## 🏗️ Architecture

```
┌─────────────────────┐
│   Circom Circuits   │ ← ZK-Proof Generation
│  - credential.circom│
│  - selective.circom │
└──────────┬──────────┘
           │
┌──────────▼──────────┐
│  Smart Contracts    │ ← Blockchain Layer
│  - Registry         │
│  - Verifier         │
└──────────┬──────────┘
           │
┌──────────▼──────────┐
│   Backend API       │ ← Node.js/Express
│  - Proof generation │
│  - Credential mgmt  │
└──────────┬──────────┘
           │
┌──────────▼──────────┐
│   Frontend Apps     │ ← React/Vite
│  - Student Wallet   │
│  - Issuer Portal    │
│  - Verifier Portal  │
└─────────────────────┘
```

## 📁 Project Structure

```
zk-credential-verification/
├── circuits/               # Circom ZK circuits
│   ├── credential.circom          # Main verification circuit
│   ├── selective_disclosure.circom # Selective proof circuit
│   ├── setup.sh                    # Circuit compilation script
│   └── package.json
├── contracts/             # Solidity smart contracts
│   ├── contracts/
│   │   ├── CredentialRegistry.sol  # Main registry
│   │   └── ZKProofVerifier.sol     # Proof verifier
│   ├── scripts/deploy.js
│   ├── test/
│   ├── hardhat.config.js
│   └── package.json
├── backend/               # Express API
│   ├── models/                     # MongoDB schemas
│   ├── routes/                     # API endpoints
│   ├── server.js
│   └── package.json
├── frontend/              # React applications
│   ├── student-wallet/             # Student credential wallet
│   ├── issuer-portal/              # Institution portal
│   └── verifier-portal/            # Employer/verifier portal
├── package.json           # Root workspace config
└── README.md
```

## 🚀 Quick Start

### Prerequisites

- **Node.js** v18+ and npm
- **MongoDB** (local or cloud)
- **Git**
- **Circom** compiler
- **Hardhat** for smart contracts

### Installation

1. **Clone and install dependencies**
```powershell
git clone <your-repo-url>
cd Harin
npm run install:all
```

2. **Set up environment variables**
```powershell
Copy-Item .env.example .env
# Edit .env with your configuration
```

3. **Compile ZK Circuits**
```powershell
cd circuits
npm install
bash setup.sh  # Or run commands manually on Windows
```

4. **Compile Smart Contracts**
```powershell
cd contracts
npm install
npm run compile
```

5. **Start MongoDB**
```powershell
# Make sure MongoDB is running locally or configure cloud URI
```

6. **Start Backend**
```powershell
cd backend
npm install
npm run dev
```

7. **Start Frontend (Student Wallet)**
```powershell
cd frontend/student-wallet
npm install
npm run dev
```

## 🔧 Configuration

### Environment Variables

Create a `.env` file based on `.env.example`:

```env
# Blockchain
POLYGON_RPC_URL=https://polygon-mumbai.g.alchemy.com/v2/YOUR_KEY
PRIVATE_KEY=your_wallet_private_key

# Backend
PORT=5000
MONGODB_URI=mongodb://localhost:27017/zk-credentials
JWT_SECRET=your_secret_key

# Frontend
VITE_API_URL=http://localhost:5000
VITE_CONTRACT_ADDRESS=deployed_contract_address
VITE_CHAIN_ID=80001
```

## 📖 Usage Guide

### For Students

1. **Register** your account in the Student Wallet
2. **Receive credentials** from your institution
3. **Generate ZK proofs** when sharing credentials
4. **Choose disclosure level**:
   - Full verification (all details)
   - Selective disclosure (e.g., "GPA ≥ 3.5" without revealing exact value)
5. **Share via QR code** or proof data

### For Institutions

1. **Register** your institution
2. **Issue credentials** to students
3. **Sign credentials** cryptographically
4. **Manage** issued credentials
5. **Revoke** if necessary

### For Verifiers (Employers)

1. **Scan QR code** or receive proof
2. **Verify authenticity** via blockchain
3. **Check validity** without seeing unnecessary data
4. **Trust cryptographic proof**

## 🔐 Zero-Knowledge Proofs

### How It Works

1. **Credential Issuance**:
   - Institution creates credential with student data
   - Data is hashed using Poseidon hash
   - Hash is stored on blockchain
   - Student receives full credential + salt

2. **Proof Generation**:
   - Student inputs private data into circuit
   - Circuit verifies hash matches on-chain hash
   - Generates cryptographic proof
   - Proof reveals nothing about private data

3. **Verification**:
   - Verifier receives proof + public inputs
   - Smart contract verifies proof validity
   - No private data is exposed
   - Trust is established cryptographically

### Selective Disclosure Example

Prove "I have a CS degree with GPA ≥ 3.5" without revealing:
- Exact GPA
- Graduation year
- Student ID
- Other personal details

## 🧪 Testing

### Test Smart Contracts
```powershell
cd contracts
npm test
```

### Test Circuits
```powershell
cd circuits
npm test
```

### Test Backend API
```powershell
cd backend
npm test
```

## 🚢 Deployment

### Deploy to Polygon Mumbai (Testnet)

1. **Get test MATIC** from [Mumbai Faucet](https://faucet.polygon.technology/)

2. **Deploy contracts**:
```powershell
cd contracts
npm run deploy:mumbai
```

3. **Update frontend config** with deployed contract address

4. **Deploy backend** to your preferred hosting (Heroku, AWS, etc.)

5. **Deploy frontend** to Vercel/Netlify

## 🛠️ Technology Stack

| Layer | Technology | Purpose |
|-------|-----------|---------|
| **ZK Proofs** | Circom + SnarkJS | Generate & verify zero-knowledge proofs |
| **Blockchain** | Polygon/Ethereum | Decentralized credential registry |
| **Smart Contracts** | Solidity + Hardhat | On-chain verification logic |
| **Backend** | Node.js + Express | API & proof generation |
| **Database** | MongoDB | Off-chain encrypted data storage |
| **Frontend** | React + Vite | User interfaces |
| **Styling** | Tailwind CSS | UI design |
| **Wallet Integration** | Ethers.js | Blockchain interaction |

## 🔒 Security Features

- ✅ **Zero-knowledge proofs** - Privacy by design
- ✅ **Blockchain immutability** - Tamper-proof records
- ✅ **Cryptographic signatures** - Verified issuers
- ✅ **Selective disclosure** - Minimal data sharing
- ✅ **Decentralized** - No single point of failure
- ✅ **JWT authentication** - Secure API access
- ✅ **Encrypted storage** - Protected sensitive data

## 📚 API Documentation

### Endpoints

#### Authentication
- `POST /api/auth/register` - Register user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user

#### Credentials
- `POST /api/credentials/issue` - Issue new credential
- `GET /api/credentials/student/:id` - Get student credentials
- `POST /api/credentials/:id/revoke` - Revoke credential

#### Proofs
- `POST /api/proofs/generate` - Generate ZK proof
- `POST /api/proofs/selective` - Generate selective disclosure proof
- `POST /api/proofs/verify` - Verify proof locally

#### Verification
- `POST /api/verify/qr` - Verify via QR code
- `POST /api/verify/generate-qr` - Generate QR code

## 🤝 Contributing

1. Fork the repository
2. Create feature branch (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing-feature`)
5. Open Pull Request

## 📄 License

MIT License - see LICENSE file for details

## 🆘 Troubleshooting

### Common Issues

**Circuit compilation fails:**
- Install circom: `npm install -g circom`
- Ensure you have build tools installed

**MongoDB connection error:**
- Check MongoDB is running: `mongod --version`
- Verify connection string in `.env`

**Smart contract deployment fails:**
- Ensure you have testnet MATIC
- Check RPC URL is correct
- Verify private key format

**Frontend can't connect to backend:**
- Check backend is running on port 5000
- Verify CORS settings
- Check API URL in frontend config

## 📞 Support

For issues and questions:
- Open an issue on GitHub
- Check documentation
- Review example code

## 🎓 Learn More

- [Circom Documentation](https://docs.circom.io/)
- [SnarkJS Guide](https://github.com/iden3/snarkjs)
- [W3C Verifiable Credentials](https://www.w3.org/TR/vc-data-model/)
- [Zero-Knowledge Proofs](https://z.cash/technology/zksnarks/)
- [Hardhat Documentation](https://hardhat.org/docs)

---

**Built with ❤️ for privacy-preserving credential verification**
