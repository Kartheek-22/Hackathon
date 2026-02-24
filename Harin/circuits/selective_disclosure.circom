pragma circom 2.0.0;

include "../node_modules/circomlib/circuits/poseidon.circom";
include "../node_modules/circomlib/circuits/comparators.circom";

/*
 * Selective Disclosure Circuit
 * Allows proving specific attributes without revealing the entire credential
 * Example: Prove GPA > 3.5 without revealing exact GPA
 */

template SelectiveDisclosure() {
    // Public inputs
    signal input credentialHash;
    signal input minGPA;          // Minimum GPA to prove (e.g., 350 for 3.5)
    
    // Private inputs
    signal input studentId;
    signal input degree;
    signal input major;
    signal input actualGPA;
    signal input graduationYear;
    signal input salt;
    
    // Output
    signal output isValid;
    
    // Verify credential hash
    component hasher = Poseidon(6);
    hasher.inputs[0] <== studentId;
    hasher.inputs[1] <== degree;
    hasher.inputs[2] <== major;
    hasher.inputs[3] <== actualGPA;
    hasher.inputs[4] <== graduationYear;
    hasher.inputs[5] <== salt;
    
    credentialHash === hasher.out;
    
    // Prove GPA is above threshold without revealing exact value
    component gpaProof = GreaterEqThan(16);
    gpaProof.in[0] <== actualGPA;
    gpaProof.in[1] <== minGPA;
    
    isValid <== gpaProof.out;
}

component main {public [credentialHash, minGPA]} = SelectiveDisclosure();
