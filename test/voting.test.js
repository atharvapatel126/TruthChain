const { expect } = require("chai");
const { ethers } = require("hardhat");

describe("Voting System", function () {
  let truthToken, newsStorage, voting;
  let owner, addr1, addr2;

  beforeEach(async function () {
    [owner, addr1, addr2] = await ethers.getSigners();

    const TruthToken = await ethers.getContractFactory("TruthToken");
    truthToken = await TruthToken.deploy();

    const NewsStorage = await ethers.getContractFactory("NewsStorage");
    newsStorage = await NewsStorage.deploy();

    const Voting = await ethers.getContractFactory("Voting");
    voting = await Voting.deploy(await truthToken.getAddress(), await newsStorage.getAddress());

    // Mint tokens to addr1 and addr2
    await truthToken.mint(addr1.address, ethers.parseUnits("1000", 18));
    await truthToken.mint(addr2.address, ethers.parseUnits("1000", 18));

    // Submit a news item
    await newsStorage.submitNews("Qm123", 86400); // newsId 0
  });

  it("Should allow a user to vote with stake", async function () {
    const stakeAmount = ethers.parseUnits("100", 18);
    
    // Approve token transfer
    await truthToken.connect(addr1).approve(await voting.getAddress(), stakeAmount);

    await expect(voting.connect(addr1).vote(0, true, stakeAmount))
      .to.emit(voting, "Voted")
      .withArgs(0, addr1.address, true, stakeAmount);

    const voteData = await voting.newsVotes(0);
    expect(voteData.trueVotes).to.equal(stakeAmount);
    expect(voteData.totalStake).to.equal(stakeAmount);
  });
});
