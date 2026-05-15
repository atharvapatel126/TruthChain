const { expect } = require("chai");
const { ethers } = require("hardhat");

describe("NewsStorage", function () {
  it("Should submit news and store ipfsHash correctly", async function () {
    const NewsStorage = await ethers.getContractFactory("NewsStorage");
    const storage = await NewsStorage.deploy();

    const ipfsHash = "QmTestHash123";
    const votingDuration = 86400; // 1 day

    await expect(storage.submitNews(ipfsHash, votingDuration))
      .to.emit(storage, "NewsSubmitted")
      .withArgs(0, ipfsHash, (await ethers.getSigners())[0].address);

    const newsItem = await storage.getNews(0);
    expect(newsItem.ipfsHash).to.equal(ipfsHash);
  });
});
