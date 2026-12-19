## Front_Running<br><small><small style="color : grey">Blockchain</small></small>

### Description
A mysterious vault has been discovered on the blockchain. It's programmed to release a secret flag to anyone who can provide the correct pre-image to a specific hash.

Our sensors indicate that a "Victim Bot" has found the answer and is currently trying to submit it, but they are being very stingy with their gas price. Contract: here

### To Summarize
According to the challenge there is an attacker that is sending the pre-image solution. So we need to get the data from that transaction and read the pre-image value. Now we send that value from our side (because I think we have been assigned the **studentAddress**) using the contract's solve function
```solidity
function solve(string memory solution) public {
    require(!revealed, "Challenge already solved!");
    require(keccak256(abi.encodePacked(solution)) == targetHash, "Incorrect solution!");

    require(msg.sender == studentAddress, "Only the student can claim the flag!");

    revealed = true;
    emit FlagRevealed(flag);
}
```

### Solution
The `read_mempool/index.js` performs all the steps required to get the flag:
- Get the pre-image from mempool
- Send pre-image to contract and get the flag
```bash
node index.js

/*
OUPTUT:
    Pre-image: academy{m3mp00l_p1r4t3}
    Sending pre-image solution...
    Solution sent...
    Flag: academy{**redacted**}
*/
```
