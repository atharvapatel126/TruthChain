// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

import "@openzeppelin/contracts/token/ERC20/IERC20.sol";
import "./NewsStorage.sol";

contract Voting {
    IERC20 public truthToken;
    NewsStorage public newsStorage;

    struct VoteData {
        uint256 trueVotes;
        uint256 fakeVotes;
        uint256 totalStake;
        bool finalized;
        bool isTrueResult;
        mapping(address => uint256) userStakes;
        mapping(address => bool) userVote; // true = true, false = fake
        mapping(address => bool) hasVoted;
        mapping(address => bool) hasClaimed;
    }

    mapping(uint256 => VoteData) public newsVotes;

    // Reputation mappings
    mapping(address => uint256) public correctVotes;
    mapping(address => uint256) public wrongVotes;

    event Voted(uint256 indexed newsId, address indexed voter, bool isTrue, uint256 stake);
    event VoteFinalized(uint256 indexed newsId, bool isTrue);
    event RewardClaimed(uint256 indexed newsId, address indexed voter, uint256 rewardAmount);
    event StakeSlashed(uint256 indexed newsId, address indexed voter, uint256 lostAmount);

    constructor(address _truthToken, address _newsStorage) {
        truthToken = IERC20(_truthToken);
        newsStorage = NewsStorage(_newsStorage);
    }

    function vote(uint256 _newsId, bool _isTrue, uint256 _stakeAmount) public {
        NewsStorage.News memory news = newsStorage.getNews(_newsId);
        require(block.timestamp < news.voteDeadline, "Voting period ended");
        require(_stakeAmount > 0, "Stake must be greater than 0");
        
        VoteData storage vData = newsVotes[_newsId];
        require(!vData.hasVoted[msg.sender], "Already voted");

        require(truthToken.transferFrom(msg.sender, address(this), _stakeAmount), "Stake transfer failed");

        vData.hasVoted[msg.sender] = true;
        vData.userStakes[msg.sender] = _stakeAmount;
        vData.userVote[msg.sender] = _isTrue;
        vData.totalStake += _stakeAmount;

        if (_isTrue) {
            vData.trueVotes += _stakeAmount;
        } else {
            vData.fakeVotes += _stakeAmount;
        }

        emit Voted(_newsId, msg.sender, _isTrue, _stakeAmount);
    }

    function finalizeVote(uint256 _newsId) public {
        NewsStorage.News memory news = newsStorage.getNews(_newsId);
        require(block.timestamp >= news.voteDeadline, "Voting period not ended yet");
        
        VoteData storage vData = newsVotes[_newsId];
        require(!vData.finalized, "Already finalized");

        vData.finalized = true;
        vData.isTrueResult = vData.trueVotes > vData.fakeVotes;

        emit VoteFinalized(_newsId, vData.isTrueResult);
    }

    function claimReward(uint256 _newsId) public {
        VoteData storage vData = newsVotes[_newsId];
        require(vData.finalized, "Vote not finalized yet");
        require(vData.hasVoted[msg.sender], "You did not vote on this news");
        require(!vData.hasClaimed[msg.sender], "Reward already claimed");

        vData.hasClaimed[msg.sender] = true;

        bool userVoted = vData.userVote[msg.sender];
        uint256 userStake = vData.userStakes[msg.sender];

        if (userVoted == vData.isTrueResult) {
            // Correct vote! Increment reputation
            correctVotes[msg.sender]++;
            
            // Calculate reward: original stake + proportional share of slashed stakes
            uint256 winningPool = vData.isTrueResult ? vData.trueVotes : vData.fakeVotes;
            uint256 losingPool = vData.isTrueResult ? vData.fakeVotes : vData.trueVotes;
            
            uint256 rewardAmount = userStake;
            if (winningPool > 0) {
                uint256 shareOfLosers = (userStake * losingPool) / winningPool;
                rewardAmount += shareOfLosers;
            }

            require(truthToken.transfer(msg.sender, rewardAmount), "Reward transfer failed");
            emit RewardClaimed(_newsId, msg.sender, rewardAmount);

        } else {
            // Wrong vote! Stake slashed, reputation decreased
            wrongVotes[msg.sender]++;
            emit StakeSlashed(_newsId, msg.sender, userStake);
        }
    }

    function getReputationScore(address _user) public view returns (int256) {
        return int256(correctVotes[_user]) - int256(wrongVotes[_user]);
    }
}
