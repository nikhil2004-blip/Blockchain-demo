// SPDX-License-Identifier: MIT
pragma solidity ^0.8.19;

contract BetYourFriend {
    struct Challenge {
        address creator;
        address opponent;
        uint256 amount;
        string description;
        bool accepted;
        string creatorProof;
        string opponentProof;
        address creatorVote;
        address opponentVote;
        bool completed;
    }

    uint256 public nextChallengeId;
    mapping(uint256 => Challenge) public challenges;

    event ChallengeCreated(uint256 indexed challengeId, address creator, address opponent, uint256 amount);
    event ChallengeAccepted(uint256 indexed challengeId, address opponent);
    event ProofSubmitted(uint256 indexed challengeId, address user, string proof);
    event WinnerVoted(uint256 indexed challengeId, address voter, address winner);
    event PayoutExecuted(uint256 indexed challengeId, address winner, uint256 amount);

    function createChallenge(address _opponent, string memory _description) external payable {
        require(msg.value > 0, "Bet amount must be greater than 0");
        require(_opponent != address(0), "Invalid opponent address");
        require(_opponent != msg.sender, "Cannot challenge yourself");

        challenges[nextChallengeId] = Challenge({
            creator: msg.sender,
            opponent: _opponent,
            amount: msg.value,
            description: _description,
            accepted: false,
            creatorProof: "",
            opponentProof: "",
            creatorVote: address(0),
            opponentVote: address(0),
            completed: false
        });

        emit ChallengeCreated(nextChallengeId, msg.sender, _opponent, msg.value);
        nextChallengeId++;
    }

    function acceptChallenge(uint256 _challengeId) external payable {
        Challenge storage challenge = challenges[_challengeId];
        require(msg.sender == challenge.opponent, "Only the opponent can accept");
        require(!challenge.accepted, "Already accepted");
        require(msg.value == challenge.amount, "Must deposit equal amount");

        challenge.accepted = true;
        emit ChallengeAccepted(_challengeId, msg.sender);
    }

    function submitProof(uint256 _challengeId, string calldata _proof) external {
        Challenge storage challenge = challenges[_challengeId];
        require(challenge.accepted, "Challenge not accepted yet");
        require(!challenge.completed, "Challenge already completed");
        require(msg.sender == challenge.creator || msg.sender == challenge.opponent, "Not a participant");

        if (msg.sender == challenge.creator) {
            challenge.creatorProof = _proof;
        } else {
            challenge.opponentProof = _proof;
        }

        emit ProofSubmitted(_challengeId, msg.sender, _proof);
    }

    function voteWinner(uint256 _challengeId, address _winner) external {
        Challenge storage challenge = challenges[_challengeId];
        require(challenge.accepted, "Challenge not accepted yet");
        require(!challenge.completed, "Challenge already completed");
        require(msg.sender == challenge.creator || msg.sender == challenge.opponent, "Not a participant");
        require(_winner == challenge.creator || _winner == challenge.opponent, "Winner must be a participant");

        if (msg.sender == challenge.creator) {
            challenge.creatorVote = _winner;
        } else {
            challenge.opponentVote = _winner;
        }

        emit WinnerVoted(_challengeId, msg.sender, _winner);

        // Auto-payout if votes match
        if (challenge.creatorVote != address(0) && challenge.opponentVote != address(0)) {
            if (challenge.creatorVote == challenge.opponentVote) {
                _executePayout(_challengeId, challenge.creatorVote);
            }
        }
    }

    function _executePayout(uint256 _challengeId, address _winner) internal {
        Challenge storage challenge = challenges[_challengeId];
        uint256 totalAmount = challenge.amount * 2;
        challenge.completed = true;
        
        payable(_winner).transfer(totalAmount);
        
        emit PayoutExecuted(_challengeId, _winner, totalAmount);
    }
}
