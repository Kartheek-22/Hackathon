# 🚀 Quick Start Guide - ZK Credential Verification System

## Prerequisites

Before you begin, ensure you have the following installed:
- **Node.js** v18 or higher
- **npm** v9 or higher
- **MongoDB** (local or cloud instance running)
- **Git**

## Installation Steps

### 1. Clone and Install Dependencies

```powershell
# Navigate to project directory
cd Harin

# Install all dependencies (root + all sub-projects)
npm run install:all
```

This command will install dependencies for:
- Root workspace
- Backend API
- Frontend (student-wallet, issuer-portal, verifier-portal)
- Smart contracts

### 2. Environment Setup

The `.env` file has been created with default values. Update it with your configuration:

```powershell
# Open .env file and update these values:
# - MONGODB_URI: Your MongoDB connection string (default: mongodb://localhost:27017/zk-credentials)
# - JWT_SECRET: Change to a secure random string for production
# - POLYGON_RPC_URL: If deploying to Polygon (optional)
# - PRIVATE_KEY: Your wallet private key for contract deployment (optional)
```

### 3. Start MongoDB

Make sure MongoDB is running:

```powershell
# If MongoDB is installed locally, start it:
mongod

# Or use MongoDB Atlas (cloud) by updating MONGODB_URI in .env
```

### 4. Start the Development Environment

Option A: **Start Backend + Student Wallet** (Quick Start)
```powershell
npm run dev
```

Option B: **Start All Services Individually**

Terminal 1 - Backend:
```powershell
npm run backend
```

Terminal 2 - Student Wallet:
```powershell
npm run frontend:student
```

Terminal 3 - Issuer Portal:
```powershell
npm run frontend:issuer
```

Terminal 4 - Verifier Portal:
```powershell
npm run frontend:verifier
```

### 5. Access the Applications

Once started, the applications will be available at:

- **Backend API**: http://localhost:5000
- **Student Wallet**: http://localhost:3000
- **Issuer Portal**: http://localhost:3001
- **Verifier Portal**: http://localhost:3002

### 6. Test the API

Check if the backend is running:

```powershell
# Test health endpoint
curl http://localhost:5000/health
```

Expected response:
```json
{
  "status": "ok",
  "timestamp": "2024-...",
  "service": "ZK Credential Verification API"
}
```

## 📦 Build Commands

### Backend
```powershell
cd backend
npm start
```

### Smart Contracts
```powershell
# Compile contracts
npm run compile:contracts

# Run tests
npm run test:contracts

# Deploy to local network
npm run deploy:local
```

### Circuits (Advanced)
```powershell
# Note: Circuit compilation requires Circom compiler
# Install Circom first: https://docs.circom.io/getting-started/installation/

cd circuits
bash setup.sh
```

## 🧪 Testing the System

### 1. Register an Institution
- Go to http://localhost:3001 (Issuer Portal)
- Click "Register"
- Fill in institution details
- Login with credentials

### 2. Issue a Credential
- In Issuer Portal, click "Issue Credential"
- Fill in student details
- Submit to create a credential

### 3. View as Student
- Go to http://localhost:3000 (Student Wallet)
- Register/Login as a student
- View credentials

### 4. Verify Credential
- Go to http://localhost:3002 (Verifier Portal)
- Login as verifier
- Enter credential hash to verify

## 🔧 Troubleshooting

### MongoDB Connection Error
```
Error: Cannot connect to MongoDB
```
**Solution**: Make sure MongoDB is running and the connection string in `.env` is correct.

### Port Already in Use
```
Error: Port 5000 is already in use
```
**Solution**: 
1. Change PORT in `.env` file
2. Or stop the process using that port

### Dependencies Not Installing
```powershell
# Clear cache and reinstall
rm -r node_modules
rm package-lock.json
npm cache clean --force
npm install
```

## 📚 Next Steps

1. **Deploy Smart Contracts** (Optional)
   - Set up local Hardhat network: `npx hardhat node`
   - Deploy contracts: `npm run deploy:local`

2. **Setup ZK Circuits** (Advanced)
   - Install Circom compiler
   - Run circuit setup: `cd circuits && bash setup.sh`

3. **Production Deployment**
   - Update `.env` with production values
   - Build frontend: `npm run build` in each frontend folder
   - Deploy to hosting service

## 🆘 Need Help?

Check the main [README.md](README.md) for detailed architecture and documentation.

---

**Status**: ✅ Development Ready
**Last Updated**: February 2026
