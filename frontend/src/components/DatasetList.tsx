"use client";

import { useWeb3 } from "@/context/Web3Context";
import { Star, Database, Users, TrendingUp } from "lucide-react";
import { useState } from "react";
import toast from "react-hot-toast";

export default function DatasetList() {
  const { datasets, rateDataset, account, loading } = useWeb3();
  const [hoveredRating, setHoveredRating] = useState<{ id: number; rating: number } | null>(null);

  if (datasets.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-16 px-4 bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl border-dashed shadow-2xl">
        <Database className="w-16 h-16 text-neutral-600 mb-4 drop-shadow-md" />
        <h3 className="text-xl font-bold text-white mb-2">No Datasets Found</h3>
        <p className="text-gray-500 text-center max-w-md">
          No datasets yet. Be the first 🚀
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-2xl font-bold text-white tracking-wide">Available Datasets</h2>
        <span className="bg-fuchsia-500/10 border border-fuchsia-500/20 text-fuchsia-400 py-1 px-4 rounded-full text-sm font-bold shadow-inner">
          {datasets.length} Total
        </span>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {datasets.map((dataset) => (
          <div 
            key={dataset.id} 
            className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6 hover:border-cyan-500/50 transition-all duration-500 hover:shadow-[0_0_30px_rgba(34,211,238,0.15)] group flex flex-col"
          >
            <div className="flex-1">
              <h3 className="text-xl font-bold text-white mb-2 group-hover:text-cyan-400 transition-colors drop-shadow-sm">
                {dataset.name}
              </h3>
              <p className="text-neutral-400 text-sm mb-6 line-clamp-3 leading-relaxed">
                {dataset.description}
              </p>
            </div>
            
            <div className="pt-5 border-t border-white/10 mt-auto">
              <div className="flex items-center justify-between mb-5">
                <div className="flex items-center space-x-4">
                  <div className="flex items-center text-neutral-300">
                    <TrendingUp className="w-4 h-4 mr-1.5 text-emerald-400 drop-shadow-[0_0_5px_rgba(52,211,153,0.8)]" />
                    <span className="font-bold text-emerald-400 mr-1">{dataset.averageRating.toFixed(1)}</span>
                    <span className="text-xs text-neutral-500 font-medium">/ 5.0</span>
                  </div>
                  <div className="flex items-center text-neutral-400 text-sm font-medium">
                    <Users className="w-4 h-4 mr-1.5" />
                    {dataset.numRatings} ratings
                  </div>
                </div>
              </div>
              
              <div className="flex items-center justify-between bg-black/40 p-3.5 rounded-xl border border-white/5 shadow-inner">
                <span className="text-xs font-bold text-neutral-400 uppercase tracking-wider">Rate this dataset</span>
                {dataset.hasRated ? (
                  <p className="text-emerald-400 text-sm font-bold flex items-center drop-shadow-[0_0_8px_rgba(52,211,153,0.6)]">
                    ✔ Already rated
                  </p>
                ) : account?.toLowerCase() === dataset.creator?.toLowerCase() ? (
                  <p className="text-fuchsia-400 text-sm font-bold flex items-center drop-shadow-[0_0_8px_rgba(217,70,239,0.6)]">
                    ⭐ Your Dataset
                  </p>
                ) : (
                  <div className="flex space-x-1">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <span
                        key={star}
                        onClick={() => {
                          if (!account) {
                            toast.error("Connect wallet first!");
                            return;
                          }
                          if (loading) return;
                          rateDataset(dataset.id, star);
                        }}
                        onMouseEnter={() => setHoveredRating({ id: dataset.id, rating: star })}
                        onMouseLeave={() => setHoveredRating(null)}
                        className={`transition transform hover:scale-110 p-1 ${
                          loading ? "opacity-50 cursor-wait" : "cursor-pointer"
                        }`}
                      >
                        <Star
                          className={`w-5 h-5 ${
                            (hoveredRating?.id === dataset.id && star <= hoveredRating.rating)
                              ? "fill-yellow-400 text-yellow-400 drop-shadow-[0_0_10px_rgba(250,204,21,0.8)]"
                              : "text-neutral-600 hover:text-yellow-400"
                          } transition-all duration-300`}
                        />
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
