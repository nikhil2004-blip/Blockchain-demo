"use client";

import { useState, useEffect } from "react";
import { getContract } from "@/utils/web3";
import { CONTRACT_ADDRESS, CONTRACT_ABI } from "@/utils/constants";
import { ethers } from "ethers";
import Link from "next/link";

export default function ChallengesList() {
  const [challenges, setChallenges] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchChallenges();
  }, []);

  const fetchChallenges = async () => {
    try {
      const contract = await getContract(CONTRACT_ADDRESS, CONTRACT_ABI);
      const nextId = await contract.nextChallengeId();
      const list = [];
      
      for (let i = 0; i < Number(nextId); i++) {
        const c = await contract.challenges(i);
        list.push({
          id: i,
          creator: c.creator,
          opponent: c.opponent,
          amount: ethers.formatEther(c.amount),
          description: c.description,
          accepted: c.accepted,
          completed: c.completed
        });
      }
      setChallenges(list.reverse()); // Show newest first
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const getStatus = (c) => {
    if (c.completed) return { text: "Completed", color: "text-green-400 bg-green-400/10" };
    if (c.accepted) return { text: "Ongoing", color: "text-indigo-400 bg-indigo-400/10" };
    return { text: "Pending", color: "text-yellow-400 bg-yellow-400/10" };
  };

  return (
    <main className="min-h-screen p-8 bg-[#0a0a0a]">
      <div className="max-w-6xl mx-auto">
        <div className="flex justify-between items-center mb-12">
          <Link href="/" className="text-gray-400 hover:text-white font-semibold flex items-center gap-2">
            <span>←</span> Back to Home
          </Link>
          <h1 className="text-4xl font-black gradient-text">ACTIVE CHALLENGES</h1>
          <Link href="/create" className="btn-primary">New Bet</Link>
        </div>

        {loading ? (
          <div className="text-center py-20">
            <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-indigo-500 mx-auto mb-4"></div>
            <p className="text-gray-400 animate-pulse font-medium">Scanning blockchain...</p>
          </div>
        ) : challenges.length === 0 ? (
          <div className="glass-card text-center py-20 flex flex-col items-center">
            <div className="w-16 h-16 bg-white/5 rounded-full flex items-center justify-center mb-6">
              <span className="text-2xl">🔍</span>
            </div>
            <p className="text-xl text-gray-400 mb-6 font-medium">No challenges found yet.</p>
            <Link href="/create" className="btn-primary">Start the first one!</Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {challenges.map((c) => {
              const status = getStatus(c);
              return (
                <Link key={c.id} href={`/challenges/${c.id}`} className="glass-card hover:scale-[1.02] border-white/5 hover:border-indigo-500/30 transition-all group cursor-pointer relative overflow-hidden">
                   <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
                      <span className="text-4xl font-black">#{c.id}</span>
                   </div>
                  <div className="flex justify-between items-start mb-4 relative z-10">
                    <span className={`text-[10px] font-bold uppercase tracking-widest px-2 py-1 rounded ${status.color}`}>
                      {status.text}
                    </span>
                    <span className="text-indigo-400 font-bold bg-indigo-400/10 px-2 py-1 rounded text-xs">{c.amount} ETH</span>
                  </div>
                  <h3 className="text-xl font-bold mb-4 group-hover:text-indigo-400 transition-colors line-clamp-2 min-h-[3.5rem] relative z-10">
                    {c.description}
                  </h3>
                  <div className="text-gray-500 text-[10px] font-mono space-y-2 relative z-10 border-t border-white/5 pt-4">
                    <div className="flex justify-between">
                       <span>CREATOR</span>
                       <span className="text-gray-400">{c.creator.slice(0, 6)}...{c.creator.slice(-4)}</span>
                    </div>
                    <div className="flex justify-between">
                       <span>OPPONENT</span>
                       <span className="text-gray-400">{c.opponent.slice(0, 6)}...{c.opponent.slice(-4)}</span>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        )}
      </div>
    </main>
  );
}
