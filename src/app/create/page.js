"use client";

import { useState } from "react";
import { getContract } from "@/utils/web3";
import { CONTRACT_ADDRESS, CONTRACT_ABI } from "@/utils/constants";
import { ethers } from "ethers";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function CreateChallenge() {
  const [opponent, setOpponent] = useState("");
  const [description, setDescription] = useState("");
  const [amount, setAmount] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleCreate = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const contract = await getContract(CONTRACT_ADDRESS, CONTRACT_ABI);
      // ethers v6 uses value for msg.value
      const tx = await contract.createChallenge(opponent, description, {
        value: ethers.parseEther(amount),
      });
      await tx.wait();
      alert("Challenge created successfully!");
      router.push("/challenges");
    } catch (error) {
      console.error(error);
      alert("Error creating challenge. Check console for details.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen flex flex-col items-center justify-center p-8 bg-[#0a0a0a] relative">
      <div className="absolute top-[-10%] right-[-10%] w-[40%] h-[40%] bg-indigo-600/10 rounded-full blur-[120px]" />
      
      <Link href="/" className="absolute top-8 left-8 text-gray-400 hover:text-white transition-colors">
        ← Back to Home
      </Link>

      <div className="z-10 w-full max-w-lg">
        <h1 className="text-4xl font-black mb-8 gradient-text">CREATE CHALLENGE</h1>
        
        <form onSubmit={handleCreate} className="glass-card space-y-6">
          <div>
            <label className="block text-sm font-semibold text-gray-400 mb-2">Opponent Address</label>
            <input 
              type="text" 
              required
              placeholder="0x..."
              className="w-full bg-white/5 border border-white/10 rounded-xl p-3 focus:outline-none focus:border-indigo-500 transition-colors"
              value={opponent}
              onChange={(e) => setOpponent(e.target.value)}
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-400 mb-2">Challenge Description</label>
            <textarea 
              required
              placeholder="What is the bet?"
              className="w-full bg-white/5 border border-white/10 rounded-xl p-3 focus:outline-none focus:border-indigo-500 transition-colors min-h-[100px]"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-400 mb-2">Bet Amount (ETH)</label>
            <input 
              type="number" 
              step="0.0001"
              required
              placeholder="0.01"
              className="w-full bg-white/5 border border-white/10 rounded-xl p-3 focus:outline-none focus:border-indigo-500 transition-colors"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
            />
          </div>

          <button 
            type="submit" 
            disabled={loading}
            className="w-full btn-primary py-4 text-lg"
          >
            {loading ? "Confirming..." : "Send Challenge"}
          </button>
        </form>
      </div>
    </main>
  );
}
