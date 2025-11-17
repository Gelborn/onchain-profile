const hre = require("hardhat");

async function main() {
  const OnChainProfile = await hre.ethers.getContractFactory("OnChainProfile");
  const profile = await OnChainProfile.deploy();

  await profile.waitForDeployment();

  const address = await profile.getAddress();
  console.log("OnChainProfile deployed to:", address);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
