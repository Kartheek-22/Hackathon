const { expect } = require("chai");
const { ethers } = require("hardhat");

describe("CredentialRegistry", function () {
  let credentialRegistry;
  let institution, student, verifier;

  beforeEach(async function () {
    [institution, student, verifier] = await ethers.getSigners();
    
    const CredentialRegistry = await ethers.getContractFactory("CredentialRegistry");
    credentialRegistry = await CredentialRegistry.deploy();
    await credentialRegistry.waitForDeployment();
  });

  describe("Institution Registration", function () {
    it("Should register a new institution", async function () {
      await expect(credentialRegistry.connect(institution).registerInstitution("MIT"))
        .to.emit(credentialRegistry, "InstitutionRegistered")
        .withArgs(institution.address, "MIT");

      const inst = await credentialRegistry.getInstitution(institution.address);
      expect(inst.name).to.equal("MIT");
      expect(inst.isActive).to.equal(true);
    });

    it("Should not allow duplicate registration", async function () {
      await credentialRegistry.connect(institution).registerInstitution("MIT");
      
      await expect(
        credentialRegistry.connect(institution).registerInstitution("MIT")
      ).to.be.revertedWith("Institution already registered");
    });
  });

  describe("Credential Issuance", function () {
    beforeEach(async function () {
      await credentialRegistry.connect(institution).registerInstitution("MIT");
    });

    it("Should issue a credential", async function () {
      const credentialHash = ethers.keccak256(ethers.toUtf8Bytes("credential_data"));
      
      await expect(
        credentialRegistry.connect(institution).issueCredential(student.address, credentialHash)
      )
        .to.emit(credentialRegistry, "CredentialIssued")
        .withArgs(credentialHash, student.address, institution.address);

      const cred = await credentialRegistry.getCredential(credentialHash);
      expect(cred.institution).to.equal(institution.address);
      expect(cred.isRevoked).to.equal(false);
    });

    it("Should not allow non-institution to issue credentials", async function () {
      const credentialHash = ethers.keccak256(ethers.toUtf8Bytes("credential_data"));
      
      await expect(
        credentialRegistry.connect(student).issueCredential(student.address, credentialHash)
      ).to.be.revertedWith("Not an active institution");
    });
  });

  describe("Credential Verification", function () {
    let credentialHash;

    beforeEach(async function () {
      await credentialRegistry.connect(institution).registerInstitution("MIT");
      credentialHash = ethers.keccak256(ethers.toUtf8Bytes("credential_data"));
      await credentialRegistry.connect(institution).issueCredential(student.address, credentialHash);
    });

    it("Should verify a valid credential", async function () {
      const isValid = await credentialRegistry.connect(verifier).verifyCredential(credentialHash);
      expect(isValid).to.equal(true);
    });

    it("Should revoke a credential", async function () {
      await expect(
        credentialRegistry.connect(institution).revokeCredential(credentialHash)
      )
        .to.emit(credentialRegistry, "CredentialRevoked")
        .withArgs(credentialHash, institution.address);

      const cred = await credentialRegistry.getCredential(credentialHash);
      expect(cred.isRevoked).to.equal(true);
    });

    it("Should not verify a revoked credential", async function () {
      await credentialRegistry.connect(institution).revokeCredential(credentialHash);
      
      const isValid = await credentialRegistry.connect(verifier).verifyCredential(credentialHash);
      expect(isValid).to.equal(false);
    });
  });
});
