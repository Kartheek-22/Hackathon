const hre = require("hardhat");

async function main() {
  console.log("🚀 Deploying ZK Credential Verification System...\n");

  // Deploy CredentialRegistry
  console.log("📝 Deploying CredentialRegistry...");
  const CredentialRegistry = await hre.ethers.getContractFactory("CredentialRegistry");
  const credentialRegistry = await CredentialRegistry.deploy();
  await credentialRegistry.waitForDeployment();
  const registryAddress = await credentialRegistry.getAddress();
  console.log("✅ CredentialRegistry deployed to:", registryAddress);

  // Note: ZKProofVerifier deployment requires the verifier contract address
  // This will be generated from the circom circuit setup
  console.log("\n⚠️  To deploy ZKProofVerifier:");
  console.log("   1. Run circuit setup: cd circuits && bash setup.sh");
  console.log("   2. The verifier contract will be generated at contracts/CredentialVerifier.sol");
  console.log("   3. Deploy the generated verifier contract");
  console.log("   4. Then deploy ZKProofVerifier with the verifier address");

  console.log("\n📋 Deployment Summary:");
  console.log("====================");
  console.log("CredentialRegistry:", registryAddress);
  console.log("Network:", hre.network.name);
  console.log("\n✅ Deployment complete!");

  // Save deployment addresses
  const fs = require("fs");
  const deploymentInfo = {
    network: hre.network.name,
    credentialRegistry: registryAddress,
    timestamp: new Date().toISOString()
  };
  
  fs.writeFileSync(
    "./deployment.json",
    JSON.stringify(deploymentInfo, null, 2)
  );
  console.log("\n💾 Deployment info saved to deployment.json");
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });
