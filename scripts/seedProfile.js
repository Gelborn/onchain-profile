const hre = require("hardhat");
require("dotenv").config();

async function main() {
  const { PROFILE_CONTRACT_ADDRESS } = process.env;
  if (!PROFILE_CONTRACT_ADDRESS) {
    throw new Error("PROFILE_CONTRACT_ADDRESS not set in .env");
  }

  const [deployer] = await hre.ethers.getSigners();
  console.log("Using signer:", deployer.address);

  const profile = await hre.ethers.getContractAt(
    "OnChainProfile",
    PROFILE_CONTRACT_ADDRESS,
    deployer
  );

  const tx = await profile.setProfile(
    "Gelborn",
    "Product-minded builder & explorer",
    "@gelborn"
  );
  console.log("setProfile tx hash:", tx.hash);
  await tx.wait();

  console.log("Profile set on-chain");
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
