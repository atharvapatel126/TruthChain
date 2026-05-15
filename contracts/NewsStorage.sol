// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

contract NewsStorage {
    struct News {
        uint256 id;
        string ipfsHash;
        address author;
        uint256 timestamp;
        uint256 voteDeadline;
    }

    mapping(uint256 => News) public newsItems;
    uint256 public nextNewsId;

    event NewsSubmitted(uint256 indexed id, string ipfsHash, address indexed author);

    function submitNews(string memory _ipfsHash, uint256 _votingDuration) public {
        uint256 newsId = nextNewsId++;
        
        newsItems[newsId] = News({
            id: newsId,
            ipfsHash: _ipfsHash,
            author: msg.sender,
            timestamp: block.timestamp,
            voteDeadline: block.timestamp + _votingDuration
        });

        emit NewsSubmitted(newsId, _ipfsHash, msg.sender);
    }

    function getNews(uint256 _id) public view returns (News memory) {
        return newsItems[_id];
    }
}
