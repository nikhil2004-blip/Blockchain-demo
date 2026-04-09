import { ethers } from "ethers";

export const getContract = async (contractAddress, abi) => {
  if (!window.ethereum) {
    throw new Error("MetaMask is not installed");
  }

  const provider = new ethers.BrowserProvider(window.ethereum);
  const signer = await provider.getSigner();
  const contract = new ethers.Contract(contractAddress, abi, signer);

  return contract;
};

export const connectWallet = async () => {
  if (typeof window !== "undefined" && window.ethereum) {
    // Reload page when account changes to keep UI in sync
    window.ethereum.on('accountsChanged', () => {
      window.location.reload();
    });

    try {
      const accounts = await window.ethereum.request({
        method: "eth_requestAccounts",
      });
      return accounts[0];
    } catch (error) {
      console.error("Connection error:", error);
    }
  } else {
    alert("Please install MetaMask!");
  }
};
