// SPDX-License-Identifier: MIT
pragma solidity ^0.8.19;

/**
 * @title CredentialRegistry
 * @dev Manages academic credentials on-chain with privacy preservation
 */
contract CredentialRegistry {
    
    struct Credential {
        bytes32 credentialHash;  // Hash of the credential data
        address institution;     // Institution that issued the credential
        uint256 issuedAt;       // Timestamp when issued
        bool isRevoked;         // Revocation status
        bool exists;            // Check if credential exists
    }
    
    struct Institution {
        string name;
        address admin;
        bool isActive;
        bool exists;
    }
    
    // Mappings
    mapping(bytes32 => Credential) public credentials;
    mapping(address => Institution) public institutions;
    mapping(address => bytes32[]) public studentCredentials;
    
    // Events
    event InstitutionRegistered(address indexed institution, string name);
    event CredentialIssued(bytes32 indexed credentialHash, address indexed student, address indexed institution);
    event CredentialRevoked(bytes32 indexed credentialHash, address indexed institution);
    event CredentialVerified(bytes32 indexed credentialHash, address indexed verifier);
    
    // Modifiers
    modifier onlyInstitution() {
        require(institutions[msg.sender].exists && institutions[msg.sender].isActive, "Not an active institution");
        _;
    }
    
    modifier credentialExists(bytes32 credentialHash) {
        require(credentials[credentialHash].exists, "Credential does not exist");
        _;
    }
    
    /**
     * @dev Register a new institution
     */
    function registerInstitution(string memory name) external {
        require(!institutions[msg.sender].exists, "Institution already registered");
        
        institutions[msg.sender] = Institution({
            name: name,
            admin: msg.sender,
            isActive: true,
            exists: true
        });
        
        emit InstitutionRegistered(msg.sender, name);
    }
    
    /**
     * @dev Issue a new credential
     * @param student Address of the student
     * @param credentialHash Hash of the credential data (generated off-chain)
     */
    function issueCredential(
        address student,
        bytes32 credentialHash
    ) external onlyInstitution {
        require(!credentials[credentialHash].exists, "Credential already exists");
        require(student != address(0), "Invalid student address");
        
        credentials[credentialHash] = Credential({
            credentialHash: credentialHash,
            institution: msg.sender,
            issuedAt: block.timestamp,
            isRevoked: false,
            exists: true
        });
        
        studentCredentials[student].push(credentialHash);
        
        emit CredentialIssued(credentialHash, student, msg.sender);
    }
    
    /**
     * @dev Revoke a credential
     */
    function revokeCredential(bytes32 credentialHash) 
        external 
        onlyInstitution 
        credentialExists(credentialHash) 
    {
        require(credentials[credentialHash].institution == msg.sender, "Not the issuing institution");
        require(!credentials[credentialHash].isRevoked, "Already revoked");
        
        credentials[credentialHash].isRevoked = true;
        
        emit CredentialRevoked(credentialHash, msg.sender);
    }
    
    /**
     * @dev Verify a credential exists and is not revoked
     */
    function verifyCredential(bytes32 credentialHash) 
        external 
        credentialExists(credentialHash)
        returns (bool) 
    {
        Credential memory cred = credentials[credentialHash];
        
        emit CredentialVerified(credentialHash, msg.sender);
        
        return cred.exists && !cred.isRevoked;
    }
    
    /**
     * @dev Get credential details
     */
    function getCredential(bytes32 credentialHash) 
        external 
        view 
        credentialExists(credentialHash)
        returns (
            address institution,
            uint256 issuedAt,
            bool isRevoked
        ) 
    {
        Credential memory cred = credentials[credentialHash];
        return (cred.institution, cred.issuedAt, cred.isRevoked);
    }
    
    /**
     * @dev Get all credentials for a student
     */
    function getStudentCredentials(address student) 
        external 
        view 
        returns (bytes32[] memory) 
    {
        return studentCredentials[student];
    }
    
    /**
     * @dev Get institution details
     */
    function getInstitution(address institution) 
        external 
        view 
        returns (string memory name, bool isActive) 
    {
        Institution memory inst = institutions[institution];
        require(inst.exists, "Institution does not exist");
        return (inst.name, inst.isActive);
    }
}
