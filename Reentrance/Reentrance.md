## Reentrace<br><small><small style="color : grey">Blockchain</small></small>

### Description
The lead developer at SecureBank Corp is back, and he's doubling down. After the last "incident," he claims he's patched the vault and created the ultimate, unhackable Ethereum contract. He's so confident, he's explicitly taunting the security team to try and break it.

He says, "I've added the checks, I've added the balances. There is no way you can withdraw more than you own."

Your mission: Wipe the smile off his face. Drain the vault down to 0 and force the contract to surrender the flag. Contract: here

### To Summarize
The vulnerability is found in `function withdraw(uint amount) public`
```solidity
(bool sent, ) = msg.sender.call{value: amount}(""); //<--- Here
balances[msg.sender] -= amount;
```
That part of the function calls the `receive()` function of the message's sender, which will receive `amount` from the call. And only after that does it update the actual balance value.

So we make our own contract in `eth_balance_0/Attack.sol` which has an `attack()` function that will deposit some amount `val` into the bank and then withdraw that amount back. There is also a `receive()` function that will call the `withdraw(val)` again if the *bank balance>=val*. And because of how the `withdraw()` function is defined in the bank's contract we will keep withdrawing until the bank is empty.

### Solution
`eth_balance_0/index.js` uploads the `Attack.sol` contract and calls `attacker{value: 1 ETH}()`
```bash
#Ensure the use 'npm install' on the eth_balance_0 directory
node index.js
```