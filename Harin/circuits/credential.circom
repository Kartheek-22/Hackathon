pragma circom 2.0.0;

/*
 * Zero-Knowledge Proof Circuit for Academic Credential Verification
 * This circuit allows a student to prove they have a valid credential
 * without revealing all the credential details
 */

include "../node_modules/circomlib/circuits/poseidon.circom";
include "../node_modules/circomlib/circuits/comparators.circom";

template CredentialVerification() {
    // Public inputs (visible to verifier)
    signal input institutionId;
    signal input credentialHash;  // Hash of the credential stored on blockchain
    
    // Private inputs (known only to prover/student)
    signal input studentId;
    signal input degree;          // e.g., 1=Bachelor, 2=Master, 3=PhD
    signal input major;           // Hashed major code
    signal input gpa;             // GPA * 100 (e.g., 3.75 = 375)
    signal input graduationYear;
    signal input salt;            // Random salt for privacy
    
    // Output
    signal output validCredential;
    
    // Constraints
    component hasher = Poseidon(6);
    hasher.inputs[0] <== studentId;
    hasher.inputs[1] <== degree;
    hasher.inputs[2] <== major;
    hasher.inputs[3] <== gpa;
    hasher.inputs[4] <== graduationYear;
    hasher.inputs[5] <== salt;
    
    // Verify the hash matches the public credential hash
    credentialHash === hasher.out;
    
    // Additional constraints (optional selective disclosure)
    // Verify GPA is above minimum threshold (e.g., 2.0)
    component gpaCheck = GreaterEqThan(16);
    gpaCheck.in[0] <== gpa;
    gpaCheck.in[1] <== 200; // Minimum GPA 2.0 * 100
    
    // Verify graduation year is valid (between 1950 and 2030)
    component yearCheck = GreaterEqThan(16);
    yearCheck.in[0] <== graduationYear;
    yearCheck.in[1] <== 1950;
    
    component yearCheckMax = LessEqThan(16);
    yearCheckMax.in[0] <== graduationYear;
    yearCheckMax.in[1] <== 2030;
    
    // All checks must pass
    validCredential <== gpaCheck.out * yearCheck.out * yearCheckMax.out;
}

component main {public [institutionId, credentialHash]} = CredentialVerification();
