const hre = require("hardhat");

async function main() {
  console.log("Deploying BetYourFriend contract...");

  const BetYourFriend = await hre.ethers.getContractFactory("BetYourFriend");
  const betYourFriend = await BetYourFriend.deploy();

  await betYourFriend.waitForDeployment();

  const address = await betYourFriend.getAddress();
  console.log(`BetYourFriend deployed to: ${address}`);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
