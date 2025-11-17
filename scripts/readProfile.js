const hre = require("hardhat");
require("dotenv").config();

async function main() {
  const { PROFILE_CONTRACT_ADDRESS } = process.env;
  if (!PROFILE_CONTRACT_ADDRESS) {
    throw new Error("PROFILE_CONTRACT_ADDRESS not set in .env");
  }

  const [deployer] = await hre.ethers.getSigners();

  const profile = await hre.ethers.getContractAt(
    "OnChainProfile",
    PROFILE_CONTRACT_ADDRESS
  );

  const [name, bio, twitter] = await profile.getProfile(deployer.address);

  console.log({
    address: deployer.address,
    name,
    bio,
    twitter,
  });
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
