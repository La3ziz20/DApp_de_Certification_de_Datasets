// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;

contract DatasetCertification {
    struct Dataset {
        uint256 id;
        string name;
        string description;
        uint256 totalRating;
        uint256 numRatings;
        address creator;
    }

    Dataset[] public datasets;

    mapping(address => uint256) public userTokenBalances;
    mapping(uint256 => mapping(address => bool)) public hasRated;

    uint256 public constant REWARD_AMOUNT = 10;

    event DatasetAdded(uint256 id, string name, string description);
    event DatasetRated(uint256 datasetId, address rater, uint256 rating);
    event TokensRewarded(address user, uint256 amount);

    function addDataset(string memory _name, string memory _description) public {
        uint256 newId = datasets.length;
        datasets.push(Dataset({
            id: newId,
            name: _name,
            description: _description,
            totalRating: 0,
            numRatings: 0,
            creator: msg.sender
        }));
        
        emit DatasetAdded(newId, _name, _description);
    }

    function rateDataset(uint256 _datasetId, uint256 _rating) public {
        require(_datasetId < datasets.length, "Dataset does not exist");
        require(_rating >= 1 && _rating <= 5, "Rating must be between 1 and 5");
        require(!hasRated[_datasetId][msg.sender], "You have already rated this dataset");

        Dataset storage dataset = datasets[_datasetId];
        require(msg.sender != dataset.creator, "You cannot rate your own dataset");

        dataset.totalRating += _rating;
        dataset.numRatings += 1;
        
        hasRated[_datasetId][msg.sender] = true;
        
        // Reward the creator of the dataset
        userTokenBalances[dataset.creator] += REWARD_AMOUNT;

        emit DatasetRated(_datasetId, msg.sender, _rating);
        emit TokensRewarded(dataset.creator, REWARD_AMOUNT);
    }

    function getAverage(uint256 _datasetId) public view returns (uint256) {
        require(_datasetId < datasets.length, "Dataset does not exist");
        Dataset storage dataset = datasets[_datasetId];
        
        if (dataset.numRatings == 0) {
            return 0;
        }
        
        // Return average rating multiplied by 10 to keep 1 decimal precision (e.g., 4.5 -> 45)
        return (dataset.totalRating * 10) / dataset.numRatings;
    }

    function getDatasetsCount() public view returns (uint256) {
        return datasets.length;
    }
    
    function getAllDatasets() public view returns (Dataset[] memory) {
        return datasets;
    }

    function getUserTokenBalance(address _user) public view returns (uint256) {
        return userTokenBalances[_user];
    }
}
