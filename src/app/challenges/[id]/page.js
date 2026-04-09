"use client";

import { useState, useEffect } from "react";
import { getContract } from "@/utils/web3";
import { CONTRACT_ADDRESS, CONTRACT_ABI } from "@/utils/constants";
import { ethers } from "ethers";
import Link from "next/link";
import { useParams } from "next/navigation";

export default function ChallengeDetail() {
  const { id } = useParams();
  const [challenge, setChallenge] = useState(null);
  const [account, setAccount] = useState("");
  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState(false);
  const [proof, setProof] = useState("");

  useEffect(() => {
    fetchData();
  }, [id]);

  const fetchData = async () => {
    try {
      const contract = await getContract(CONTRACT_ADDRESS, CONTRACT_ABI);
      const c = await contract.challenges(id);
      
      let currentAccount = "";
      if (typeof window !== "undefined" && window.ethereum) {
        const accounts = await window.ethereum.request({ method: "eth_accounts" });
        currentAccount = accounts[0]?.toLowerCase() || "";
      }
      setAccount(currentAccount);

      setChallenge({
        id,
        creator: c.creator.toLowerCase(),
        opponent: c.opponent.toLowerCase(),
        amount: ethers.formatEther(c.amount),
        description: c.description,
        accepted: c.accepted,
        creatorProof: c.creatorProof,
        opponentProof: c.opponentProof,
        creatorVote: c.creatorVote.toLowerCase(),
        opponentVote: c.opponentVote.toLowerCase(),
        completed: c.completed
      });
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleAccept = async () => {
    setActionLoading(true);
    try {
      const contract = await getContract(CONTRACT_ADDRESS, CONTRACT_ABI);
      const tx = await contract.acceptChallenge(id, {
        value: ethers.parseEther(challenge.amount)
      });
      await tx.wait();
      fetchData();
    } catch (error) {
      console.error(error);
      alert("Error accepting challenge.");
    } finally {
      setActionLoading(false);
    }
  };

  const handleSubmitProof = async (e) => {
    e.preventDefault();
    if (!proof) return;
    setActionLoading(true);
    try {
      const contract = await getContract(CONTRACT_ADDRESS, CONTRACT_ABI);
      const tx = await contract.submitProof(id, proof);
      await tx.wait();
      setProof("");
      fetchData();
    } catch (error) {
      console.error(error);
      alert("Error submitting proof.");
    } finally {
      setActionLoading(false);
    }
  };

  const handleVote = async (winner) => {
    setActionLoading(true);
    try {
      const contract = await getContract(CONTRACT_ADDRESS, CONTRACT_ABI);
      const tx = await contract.voteWinner(id, winner);
      await tx.wait();
      fetchData();
    } catch (error) {
      console.error(error);
      alert("Error voting.");
    } finally {
      setActionLoading(false);
    }
  };

  if (loading) return <div className="min-h-screen bg-[#0a0a0a] flex items-center justify-center text-gray-400 font-medium">Reading blockchain...</div>;
  if (!challenge) return <div className="min-h-screen bg-[#0a0a0a] flex items-center justify-center text-gray-400 font-medium">Challenge not found.</div>;

  const isCreator = account === challenge.creator;
  const isOpponent = account === challenge.opponent;
  const isParticipant = isCreator || isOpponent;
  const zeroAddr = "0x0000000000000000000000000000000000000000";

  return (
    <main className="min-h-screen p-8 bg-[#0a0a0a] flex flex-col items-center relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-[300px] bg-gradient-to-b from-indigo-600/10 to-transparent pointer-events-none" />

      <div className="max-w-4xl w-full z-10">
        <Link href="/challenges" className="text-gray-500 hover:text-white mb-10 inline-flex items-center gap-2 transition-colors font-semibold">
           <span>←</span> All Challenges
        </Link>
        
        <div className="glass-card mb-8 p-10">
           <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-10">
              <div>
                <p className="text-[10px] text-indigo-400 font-black uppercase tracking-[0.2em] mb-1">Contract Protected Bet</p>
                <h1 className="text-4xl md:text-5xl font-black gradient-text uppercase tracking-tight">Challenge #{id}</h1>
              </div>
              <div className="bg-white/5 p-4 rounded-2xl border border-white/10 text-right">
                 <p className="text-[10px] text-gray-500 font-bold uppercase mb-1">Pot Size</p>
                 <span className="text-3xl font-black text-white">{challenge.amount} <span className="text-indigo-500">ETH</span></span>
              </div>
           </div>
           
           <div className="mb-10">
              <p className="text-[10px] text-gray-500 font-bold uppercase mb-4 tracking-widest">Challenge parameters</p>
              <p className="text-2xl text-gray-200 font-medium leading-relaxed italic">
                "{challenge.description}"
              </p>
           </div>

           <div className="grid grid-cols-1 md:grid-cols-2 gap-8 border-t border-white/5 pt-8">
              <div className={`p-4 rounded-xl border ${isCreator ? "border-indigo-500/30 bg-indigo-500/5" : "border-white/5"}`}>
                <p className="text-[10px] uppercase tracking-widest mb-2 font-bold text-gray-500">Creator {isCreator && "(You)"}</p>
                <p className="font-mono text-xs text-indigo-300">{challenge.creator}</p>
              </div>
              <div className={`p-4 rounded-xl border ${isOpponent ? "border-indigo-500/30 bg-indigo-500/5" : "border-white/5"}`}>
                <p className="text-[10px] uppercase tracking-widest mb-2 font-bold text-gray-500">Opponent {isOpponent && "(You)"}</p>
                <p className="font-mono text-xs text-indigo-300">{challenge.opponent}</p>
              </div>
           </div>
        </div>

        {/* Action Panel */}
        <div className="space-y-6">
          {!challenge.accepted && isOpponent && (
            <div className="glass-card bg-indigo-600/20 border-indigo-500/50 p-10 text-center animate-in fade-in slide-in-from-bottom duration-500">
               <div className="w-16 h-16 bg-white/10 rounded-full flex items-center justify-center mx-auto mb-6">
                  <span className="text-2xl">🤝</span>
               </div>
               <h3 className="text-2xl font-black mb-2">AWAITING YOUR ACCEPTANCE</h3>
               <p className="text-gray-400 mb-8 max-w-md mx-auto leading-relaxed">To activate this bet, you must deposit an equal amount of <span className="text-white font-bold">{challenge.amount} ETH</span> into the escrow contract.</p>
               <button onClick={handleAccept} disabled={actionLoading} className="btn-primary w-full md:w-auto md:px-20 py-4 text-lg">
                 {actionLoading ? "Processing..." : "Accept & Fund Bet"}
               </button>
            </div>
          )}

          {!challenge.accepted && isCreator && (
             <div className="glass-card bg-yellow-600/10 border-yellow-500/20 text-center p-8">
                <p className="text-yellow-500 font-bold uppercase tracking-widest text-xs">Waiting for opponent to accept</p>
             </div>
          )}

          {challenge.accepted && !challenge.completed && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 animate-in fade-in duration-700">
              {/* Proof Section */}
              <div className="glass-card p-8">
                 <h3 className="text-xl font-black mb-6 flex items-center gap-3">
                    <span className="w-8 h-8 bg-white/5 rounded-lg flex items-center justify-center text-sm">📄</span>
                    EVIDENCE
                 </h3>
                 
                 {isParticipant ? (
                    <form onSubmit={handleSubmitProof} className="space-y-4 mb-8">
                      <div className="relative">
                        <textarea 
                          placeholder="Link to proof or summary of victory..."
                          className="w-full bg-white/5 border border-white/10 rounded-xl p-4 focus:outline-none focus:border-indigo-500 transition-colors min-h-[100px] text-sm leading-relaxed"
                          value={proof}
                          onChange={(e) => setProof(e.target.value)}
                        />
                      </div>
                      <button type="submit" disabled={actionLoading || !proof} className="btn-primary w-full py-3 text-sm">
                        {actionLoading ? "Uploading..." : "Submit My Proof"}
                      </button>
                    </form>
                 ) : (
                    <p className="text-gray-500 text-sm mb-8">Only participants can submit proof.</p>
                 )}

                 <div className="space-y-4">
                    <div className="p-3 bg-white/5 rounded-xl">
                       <p className="text-[10px] text-indigo-400 uppercase font-black tracking-widest mb-2">Creator's Proof</p>
                       <p className="text-sm text-gray-300 break-words">{challenge.creatorProof || <span className="text-gray-600 italic">No proof yet</span>}</p>
                    </div>
                    <div className="p-3 bg-white/5 rounded-xl">
                       <p className="text-[10px] text-purple-400 uppercase font-black tracking-widest mb-2">Opponent's Proof</p>
                       <p className="text-sm text-gray-300 break-words">{challenge.opponentProof || <span className="text-gray-600 italic">No proof yet</span>}</p>
                    </div>
                 </div>
              </div>

              {/* Voting Section */}
              <div className="glass-card p-8">
                 <h3 className="text-xl font-black mb-6 flex items-center gap-3">
                    <span className="w-8 h-8 bg-white/5 rounded-lg flex items-center justify-center text-sm">⚖️</span>
                    JUDGEMENT
                 </h3>

                 {isParticipant ? (
                    <div className="space-y-6 mb-8">
                       <p className="text-sm text-gray-400">Select who won. If both of you select the same person, funds are released automatically.</p>
                       <div className="grid grid-cols-2 gap-3">
                          <button onClick={() => handleVote(challenge.creator)} disabled={actionLoading} className="py-4 border border-white/10 rounded-2xl hover:bg-white/5 text-xs font-black tracking-widest uppercase transition-all hover:border-indigo-500/50">
                            Creator Won
                          </button>
                          <button onClick={() => handleVote(challenge.opponent)} disabled={actionLoading} className="py-4 border border-white/10 rounded-2xl hover:bg-white/5 text-xs font-black tracking-widest uppercase transition-all hover:border-indigo-500/50">
                            Opponent Won
                          </button>
                       </div>
                    </div>
                 ) : (
                    <p className="text-gray-500 text-sm mb-8">Only participants can vote.</p>
                 )}

                 <div className="space-y-4">
                    <div className="p-3 bg-white/5 rounded-xl border-l-2 border-indigo-500">
                       <p className="text-[10px] text-gray-500 uppercase font-black tracking-widest mb-1">Creator Voted For</p>
                       <p className="text-xs font-mono text-gray-300">
                          {challenge.creatorVote === zeroAddr ? <span className="text-gray-600">Pending</span> : challenge.creatorVote}
                       </p>
                    </div>
                    <div className="p-3 bg-white/5 rounded-xl border-l-2 border-purple-500">
                       <p className="text-[10px] text-gray-500 uppercase font-black tracking-widest mb-1">Opponent Voted For</p>
                       <p className="text-xs font-mono text-gray-300">
                          {challenge.opponentVote === zeroAddr ? <span className="text-gray-600">Pending</span> : challenge.opponentVote}
                       </p>
                    </div>
                 </div>
              </div>
            </div>
          )}

          {challenge.completed && (
            <div className="glass-card bg-green-900/10 border-green-500/30 p-12 text-center animate-in zoom-in duration-500">
               <div className="w-20 h-20 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-6">
                  <span className="text-3xl">🏆</span>
               </div>
               <h3 className="text-3xl font-black text-green-400 mb-2 tracking-tighter uppercase">CHALLENGE SETTLED</h3>
               <p className="text-gray-400 mb-8 leading-relaxed">The smart contract has verified the consensus and released the total pot of <span className="text-white font-bold">{challenge.amount * 2} ETH</span> to the winner.</p>
               <div className="inline-block px-4 py-2 bg-green-500/5 border border-green-500/10 rounded-lg text-xs font-mono text-green-500">
                 Transaction Status: FINALIZED
               </div>
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
