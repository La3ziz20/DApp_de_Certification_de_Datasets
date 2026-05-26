"use client";

import React, { createContext, useContext, useState, useEffect, ReactNode } from "react";
import { ethers } from "ethers";
import toast from "react-hot-toast";

declare global {
  interface Window {
    ethereum?: any;
  }
}

// Contract ABI - will be populated after compilation
import contractJSON from "../artifacts/DatasetCertification.json";
import { CONTRACT_ADDRESS } from "../constants";

interface Dataset {
  id: number;
  name: string;
  description: string;
  totalRating: number;
  numRatings: number;
  averageRating: number;
  hasRated: boolean;
  creator: string;
}

interface Web3ContextType {
  account: string | null;
  balance: string;
  tokenBalance: string;
  datasets: Dataset[];
  loading: boolean;
  connectWallet: () => Promise<void>;
  addDataset: (name: string, description: string) => Promise<void>;
  rateDataset: (id: number, rating: number) => Promise<void>;
  refreshData: () => Promise<void>;
}

const Web3Context = createContext<Web3ContextType | undefined>(undefined);

export const Web3Provider = ({ children }: { children: ReactNode }) => {
  const [account, setAccount] = useState<string | null>(null);
  const [balance, setBalance] = useState<string>("0");
  const [tokenBalance, setTokenBalance] = useState<string>("0");
  const [datasets, setDatasets] = useState<Dataset[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [contract, setContract] = useState<ethers.Contract | null>(null);

  useEffect(() => {
    if (window.ethereum) {
      window.ethereum.on("accountsChanged", handleAccountsChanged);
      window.ethereum.on("chainChanged", () => window.location.reload());
    }
    return () => {
      if (window.ethereum) {
        window.ethereum.removeListener("accountsChanged", handleAccountsChanged);
      }
    };
  }, []);

  const checkNetwork = async () => {
    if (!window.ethereum) return false;
    try {
      const chainId = await window.ethereum.request({ method: 'eth_chainId' });
      if (chainId !== '0x539') { // 1337 in hex for Ganache
        try {
          await window.ethereum.request({
            method: 'wallet_switchEthereumChain',
            params: [{ chainId: '0x539' }],
          });
          return true;
        } catch (switchError: any) {
          // This error code indicates that the chain has not been added to MetaMask.
          if (switchError.code === 4902) {
            try {
              await window.ethereum.request({
                method: 'wallet_addEthereumChain',
                params: [
                  {
                    chainId: '0x539',
                    chainName: 'Ganache Localhost',
                    rpcUrls: ['http://127.0.0.1:7545'],
                    nativeCurrency: {
                      name: 'Ethereum',
                      symbol: 'ETH',
                      decimals: 18,
                    },
                  },
                ],
              });
              return true;
            } catch (addError) {
              console.error(addError);
              toast.error("Failed to add local network to MetaMask");
              return false;
            }
          }
          toast.error("Failed to switch network");
          return false;
        }
      }
      return true;
    } catch (error) {
      console.error(error);
      return false;
    }
  };

  const handleAccountsChanged = async (accounts: string[]) => {
    if (accounts.length > 0) {
      setAccount(accounts[0]);
      await initContract(accounts[0]);
    } else {
      setAccount(null);
      setContract(null);
    }
  };

  const connectWallet = async () => {
    try {
      if (!window.ethereum) {
        toast.error("Please install MetaMask!");
        return;
      }
      setLoading(true);
      const accounts = await window.ethereum.request({ method: "eth_requestAccounts" });
      setAccount(accounts[0]);
      await initContract(accounts[0]);
      toast.success("Wallet connected!");
    } catch (error: any) {
      toast.error(error.message || "Failed to connect wallet");
    } finally {
      setLoading(false);
    }
  };

  const initContract = async (userAccount: string) => {
    try {
      const isCorrectNetwork = await checkNetwork();
      if (!isCorrectNetwork) {
        toast.error("Please switch to the Ganache Localhost network!");
        return;
      }

      const provider = new ethers.BrowserProvider(window.ethereum);
      const signer = await provider.getSigner();
      
      if (!CONTRACT_ADDRESS) {
        console.warn("Contract address not set in constants.js");
        return;
      }
      
      const datasetContract = new ethers.Contract(
        CONTRACT_ADDRESS,
        contractJSON.abi,
        signer
      );
      
      setContract(datasetContract);
      
      // Get ETH Balance
      const balanceWei = await provider.getBalance(userAccount);
      setBalance(ethers.formatEther(balanceWei));
      
      // Load initial data
      await fetchUserData(datasetContract, userAccount);
      await fetchDatasets(datasetContract, userAccount);
    } catch (error: any) {
      console.error("Error initializing contract:", error);
      toast.error("Contract error: Ensure your local hardhat node is running and the contract is deployed.");
    }
  };

  const fetchUserData = async (contractInstance: ethers.Contract, userAccount: string) => {
    try {
      const tokens = await contractInstance.getUserTokenBalance(userAccount);
      setTokenBalance(tokens.toString());
    } catch (error) {
      console.error("Error fetching user data:", error);
    }
  };

  const fetchDatasets = async (contractInstance: ethers.Contract, userAccount: string | null) => {
    try {
      const data = await contractInstance.getAllDatasets();
      
      const formattedDatasets = await Promise.all(
        data.map(async (ds: any) => {
          const avg = await contractInstance.getAverage(ds.id);
          let userHasRated = false;
          if (userAccount) {
            userHasRated = await contractInstance.hasRated(ds.id, userAccount);
          }
          return {
            id: Number(ds.id),
            name: ds.name,
            description: ds.description,
            totalRating: Number(ds.totalRating),
            numRatings: Number(ds.numRatings),
            averageRating: Number(avg) / 10,
            hasRated: userHasRated,
            creator: ds.creator,
          };
        })
      );
      
      setDatasets(formattedDatasets);
    } catch (error) {
      console.error("Error fetching datasets:", error);
    }
  };

  const refreshData = async () => {
    if (contract && account) {
      await fetchUserData(contract, account);
      await fetchDatasets(contract, account);
    }
  };

  const addDataset = async (name: string, description: string) => {
    if (!contract) {
      toast.error("Contract not initialized");
      return;
    }
    try {
      setLoading(true);
      const tx = await contract.addDataset(name, description);
      toast.loading("Transaction pending...", { id: "tx" });
      await tx.wait();
      toast.success("Dataset added successfully!", { id: "tx" });
      await refreshData();
    } catch (error: any) {
      console.error(error);
      toast.error(error.shortMessage || error.message || "Transaction failed", { id: "tx" });
    } finally {
      setLoading(false);
    }
  };

  const rateDataset = async (id: number, rating: number) => {
    if (!contract) {
      toast.error("Contract not initialized");
      return;
    }
    try {
      setLoading(true);
      const tx = await contract.rateDataset(id, rating);
      toast.loading("Transaction pending...", { id: "tx" });
      await tx.wait();
      toast.success(`Dataset rated ${rating} stars! You earned 10 tokens!`, { id: "tx" });
      await refreshData();
    } catch (error: any) {
      console.error(error);
      toast.error(error.shortMessage || error.message || "Transaction failed", { id: "tx" });
    } finally {
      setLoading(false);
    }
  };

  return (
    <Web3Context.Provider
      value={{
        account,
        balance,
        tokenBalance,
        datasets,
        loading,
        connectWallet,
        addDataset,
        rateDataset,
        refreshData,
      }}
    >
      {children}
    </Web3Context.Provider>
  );
};

export const useWeb3 = () => {
  const context = useContext(Web3Context);
  if (context === undefined) {
    throw new Error("useWeb3 must be used within a Web3Provider");
  }
  return context;
};
