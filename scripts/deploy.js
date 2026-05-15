const hre = require("hardhat");

async function main() {
  console.log("Starting deployment...");

  // Deploy TruthToken
  const TruthToken = await hre.ethers.getContractFactory("TruthToken");
  const truthToken = await TruthToken.deploy();
  await truthToken.waitForDeployment();
  const tokenAddress = await truthToken.getAddress();
  console.log(`TruthToken deployed to: ${tokenAddress}`);

  // Deploy NewsStorage
  const NewsStorage = await hre.ethers.getContractFactory("NewsStorage");
  const newsStorage = await NewsStorage.deploy();
  await newsStorage.waitForDeployment();
  const storageAddress = await newsStorage.getAddress();
  console.log(`NewsStorage deployed to: ${storageAddress}`);

  // Deploy Voting
  const Voting = await hre.ethers.getContractFactory("Voting");
  const voting = await Voting.deploy(tokenAddress, storageAddress);
  await voting.waitForDeployment();
  const votingAddress = await voting.getAddress();
  console.log(`Voting System deployed to: ${votingAddress}`);

  console.log("\nDeployment successful! Copy these addresses into your frontend config.");
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
