#!/bin/bash

# ZK Circuit Setup Script
# This script compiles circuits and generates proving/verification keys

echo "🔧 Setting up ZK circuits..."

# Create build directory
mkdir -p build

# Compile main credential circuit
echo "📦 Compiling credential verification circuit..."
circom credential.circom --r1cs --wasm --sym -o build

# Compile selective disclosure circuit
echo "📦 Compiling selective disclosure circuit..."
circom selective_disclosure.circom --r1cs --wasm --sym -o build

# Generate Powers of Tau ceremony (trusted setup)
echo "🔐 Generating Powers of Tau..."
snarkjs powersoftau new bn128 12 build/pot12_0000.ptau -v
snarkjs powersoftau contribute build/pot12_0000.ptau build/pot12_0001.ptau --name="First contribution" -v -e="random entropy"
snarkjs powersoftau prepare phase2 build/pot12_0001.ptau build/pot12_final.ptau -v

# Generate proving and verification keys for credential circuit
echo "🔑 Generating proving key for credential circuit..."
snarkjs groth16 setup build/credential.r1cs build/pot12_final.ptau build/credential_0000.zkey
snarkjs zkey contribute build/credential_0000.zkey build/credential_final.zkey --name="1st Contributor" -v -e="more random entropy"
snarkjs zkey export verificationkey build/credential_final.zkey build/verification_key.json

# Generate keys for selective disclosure circuit
echo "🔑 Generating proving key for selective disclosure circuit..."
snarkjs groth16 setup build/selective_disclosure.r1cs build/pot12_final.ptau build/selective_0000.zkey
snarkjs zkey contribute build/selective_0000.zkey build/selective_final.zkey --name="1st Contributor" -v
snarkjs zkey export verificationkey build/selective_final.zkey build/selective_verification_key.json

# Export Solidity verifier
echo "📝 Exporting Solidity verifier..."
snarkjs zkey export solidityverifier build/credential_final.zkey ../contracts/contracts/CredentialVerifier.sol

echo "✅ Circuit setup complete!"
