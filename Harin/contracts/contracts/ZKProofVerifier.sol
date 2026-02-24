// SPDX-License-Identifier: MIT
pragma solidity ^0.8.19;

/**
 * @title ZKProofVerifier
 * @dev Verifies zero-knowledge proofs for credential verification
 * This contract will be replaced by the auto-generated verifier from circom
 */
interface IVerifier {
    function verifyProof(
        uint[2] calldata _pA,
        uint[2][2] calldata _pB,
        uint[2] calldata _pC,
        uint[2] calldata _pubSignals
    ) external view returns (bool);
}

contract ZKProofVerifier {
    IVerifier public verifier;
    
    struct VerificationRequest {
        address requester;
        bytes32 credentialHash;
        uint256 timestamp;
        bool verified;
    }
    
    mapping(bytes32 => VerificationRequest) public verifications;
    
    event ProofVerified(bytes32 indexed requestId, address indexed requester, bool success);
    
    constructor(address _verifierAddress) {
        verifier = IVerifier(_verifierAddress);
    }
    
    /**
     * @dev Verify a ZK proof for a credential
     * @param _pA Proof component A
     * @param _pB Proof component B
     * @param _pC Proof component C
     * @param publicSignals Public inputs to the circuit
     * @param credentialHash Hash of the credential being verified
     */
    function verifyCredentialProof(
        uint[2] calldata _pA,
        uint[2][2] calldata _pB,
        uint[2] calldata _pC,
        uint[2] calldata publicSignals,
        bytes32 credentialHash
    ) external returns (bool) {
        bool success = verifier.verifyProof(_pA, _pB, _pC, publicSignals);
        
        bytes32 requestId = keccak256(abi.encodePacked(
            msg.sender,
            credentialHash,
            block.timestamp
        ));
        
        verifications[requestId] = VerificationRequest({
            requester: msg.sender,
            credentialHash: credentialHash,
            timestamp: block.timestamp,
            verified: success
        });
        
        emit ProofVerified(requestId, msg.sender, success);
        
        return success;
    }
    
    /**
     * @dev Get verification result
     */
    function getVerificationResult(bytes32 requestId) 
        external 
        view 
        returns (
            address requester,
            bytes32 credentialHash,
            uint256 timestamp,
            bool verified
        ) 
    {
        VerificationRequest memory req = verifications[requestId];
        return (req.requester, req.credentialHash, req.timestamp, req.verified);
    }
}
