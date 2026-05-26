"use client";

import { useWeb3 } from "@/context/Web3Context";
import { Database, Coins, Star } from "lucide-react";

export default function Dashboard() {
  const { datasets, tokenBalance, account } = useWeb3();

  // If no wallet connected, don't show the dashboard
  if (!account) return null;

  // Calculate ratings done based on hasRated locally
  const ratingsDone = datasets.filter((ds) => ds.hasRated).length;

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
      <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6 shadow-2xl flex items-center transition transform hover:scale-105 duration-300 hover:shadow-[0_0_30px_rgba(34,211,238,0.15)] group">
        <div className="bg-cyan-500/10 p-4 rounded-xl text-cyan-400 mr-4 transition-transform group-hover:scale-110">
          <Database className="w-6 h-6 drop-shadow-[0_0_10px_rgba(34,211,238,0.8)]" />
        </div>
        <div>
          <p className="text-sm font-medium text-neutral-400">Total Datasets</p>
          <h3 className="text-2xl font-bold text-white">{datasets.length}</h3>
        </div>
      </div>
      
      <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6 shadow-2xl flex items-center transition transform hover:scale-105 duration-300 hover:shadow-[0_0_30px_rgba(250,204,21,0.15)] group">
        <div className="bg-yellow-500/10 p-4 rounded-xl text-yellow-400 mr-4 transition-transform group-hover:scale-110">
          <Coins className="w-6 h-6 drop-shadow-[0_0_10px_rgba(250,204,21,0.8)]" />
        </div>
        <div>
          <p className="text-sm font-medium text-neutral-400">My Tokens</p>
          <h3 className="text-2xl font-bold text-white">{tokenBalance}</h3>
        </div>
      </div>
      
      <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6 shadow-2xl flex items-center transition transform hover:scale-105 duration-300 hover:shadow-[0_0_30px_rgba(217,70,239,0.15)] group">
        <div className="bg-fuchsia-500/10 p-4 rounded-xl text-fuchsia-400 mr-4 transition-transform group-hover:scale-110">
          <Star className="w-6 h-6 drop-shadow-[0_0_10px_rgba(217,70,239,0.8)]" />
        </div>
        <div>
          <p className="text-sm font-medium text-neutral-400">Ratings Done</p>
          <h3 className="text-2xl font-bold text-white">{ratingsDone}</h3>
        </div>
      </div>
    </div>
  );
}
