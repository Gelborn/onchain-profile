// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

contract OnChainProfile {
    struct Profile {
        string name;
        string bio;
        string twitter;
    }

    mapping(address => Profile) private profiles;

    event ProfileUpdated(address indexed user, string name, string twitter);

    function setProfile(
        string calldata name,
        string calldata bio,
        string calldata twitter
    ) external {
        profiles[msg.sender] = Profile({
            name: name,
            bio: bio,
            twitter: twitter
        });

        emit ProfileUpdated(msg.sender, name, twitter);
    }

    function getProfile(address user)
        external
        view
        returns (
            string memory name,
            string memory bio,
            string memory twitter
        )
    {
        Profile memory p = profiles[user];
        return (p.name, p.bio, p.twitter);
    }
}
