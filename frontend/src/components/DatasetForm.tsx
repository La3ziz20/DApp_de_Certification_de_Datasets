"use client";

import { useState } from "react";
import { useWeb3 } from "@/context/Web3Context";
import { PlusCircle, Loader2 } from "lucide-react";

export default function DatasetForm() {
  const { addDataset, account, loading } = useWeb3();
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !description) return;
    
    await addDataset(name, description);
    setName("");
    setDescription("");
  };

  if (!account) return null;

  return (
    <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6 shadow-2xl">
      <h2 className="text-xl font-bold mb-6 flex items-center text-white">
        <PlusCircle className="w-5 h-5 mr-3 text-cyan-400 drop-shadow-[0_0_8px_rgba(34,211,238,0.8)]" />
        Submit New Dataset
      </h2>
      
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label htmlFor="name" className="block text-sm font-medium text-neutral-300 mb-1.5 tracking-wide">
            Dataset Name
          </label>
          <input
            type="text"
            id="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            disabled={loading}
            className="w-full bg-black/40 border border-white/10 rounded-lg px-4 py-3 text-white placeholder-neutral-600 focus:outline-none focus:ring-2 focus:ring-cyan-500/50 focus:border-cyan-400 transition-all"
            placeholder="e.g., Global Weather Patterns 2023"
            required
          />
        </div>
        
        <div>
          <label htmlFor="description" className="block text-sm font-medium text-neutral-300 mb-1.5 tracking-wide">
            Description
          </label>
          <textarea
            id="description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            disabled={loading}
            rows={3}
            className="w-full bg-black/40 border border-white/10 rounded-lg px-4 py-3 text-white placeholder-neutral-600 focus:outline-none focus:ring-2 focus:ring-cyan-500/50 focus:border-cyan-400 transition-all resize-none"
            placeholder="Describe the contents, source, and potential use cases..."
            required
          />
        </div>
        
        <button
          type="submit"
          disabled={loading || !name || !description}
          className="w-full bg-gradient-to-r from-fuchsia-500 to-cyan-500 text-white font-bold tracking-wide py-3 px-4 rounded-lg transition transform hover:scale-105 duration-300 flex justify-center items-center disabled:opacity-50 disabled:cursor-not-allowed shadow-[0_0_20px_rgba(217,70,239,0.3)] hover:shadow-[0_0_30px_rgba(217,70,239,0.5)]"
        >
          {loading ? (
            <>
              <Loader2 className="w-5 h-5 mr-2 animate-spin" />
              Processing...
            </>
          ) : (
            "Submit Dataset"
          )}
        </button>
      </form>
    </div>
  );
}
