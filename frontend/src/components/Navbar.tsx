"use client";

import { useWeb3 } from "@/context/Web3Context";
import { Wallet, Coins } from "lucide-react";

export default function Navbar() {
  const { account, connectWallet, tokenBalance } = useWeb3();

  return (
    <nav className="border-b border-white/5 bg-black/30 backdrop-blur-2xl sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <div className="flex-shrink-0 flex items-center">
            <span className="text-2xl font-black tracking-tighter bg-gradient-to-r from-fuchsia-400 to-cyan-400 bg-clip-text text-transparent drop-shadow-sm">
              DataCert
            </span>
          </div>
          
          <div className="flex items-center space-x-4">
            {account && (
              <div className="hidden md:flex items-center bg-yellow-500 text-black px-4 py-1.5 rounded-full font-bold shadow-lg shadow-yellow-500/20 transition transform hover:scale-105">
                <span className="text-sm">💰 {tokenBalance} TOKENS</span>
              </div>
            )}
            
            <button
              onClick={connectWallet}
              className={`flex items-center px-7 py-2.5 rounded-full font-bold text-sm tracking-wide transition transform hover:scale-105 duration-300 ${
                account 
                  ? "bg-white/10 text-white border border-white/10 hover:bg-white/20 shadow-inner" 
                  : "bg-gradient-to-r from-fuchsia-500 to-cyan-500 text-white shadow-[0_0_20px_rgba(217,70,239,0.4)] hover:shadow-[0_0_30px_rgba(217,70,239,0.6)]"
              }`}
            >
              <Wallet className="w-4 h-4 mr-2" />
              {account ? (
                <span>
                  {account.substring(0, 6)}...{account.substring(account.length - 4)}
                </span>
              ) : (
                "Connect Wallet"
              )}
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}
