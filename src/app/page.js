"use client";

import { useState, useEffect } from "react";
import { connectWallet } from "@/utils/web3";
import Link from "next/link";

export default function Home() {
  const [account, setAccount] = useState("");

  const handleConnect = async () => {
    const addr = await connectWallet();
    if (addr) setAccount(addr);
  };

  return (
    <main className="min-h-screen flex flex-col items-center justify-center p-8 bg-[#0a0a0a] relative overflow-hidden">
      {/* Background blobs */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-indigo-600/20 rounded-full blur-[120px]" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-rose-600/20 rounded-full blur-[120px]" />

      <div className="z-10 text-center max-w-3xl">
        <h1 className="text-6xl md:text-8xl font-black mb-6 tracking-tight gradient-text">
          BET YOUR FRIEND
        </h1>
        <p className="text-xl md:text-2xl text-gray-400 mb-12 font-medium">
          The trustless way to settle scores.
        </p>

        {account ? (
          <div className="space-y-8 animate-in fade-in zoom-in duration-700">
            <div className={`glass-card p-8 border-2 ${account.toLowerCase().startsWith('0xc33') ? 'border-red-500/50 bg-red-500/5' : 'border-indigo-500/50 bg-indigo-500/5'}`}>
              <div className="flex flex-col items-center">
                <p className="text-[10px] text-gray-500 font-bold uppercase tracking-[0.3em] mb-4">Active Connection</p>
                <div className="font-mono text-white text-xs md:text-sm break-all bg-black/40 px-6 py-3 rounded-2xl border border-white/5 mb-6">
                  {account}
                </div>
                
                {account.toLowerCase().startsWith('0xc33') ? (
                  <div className="space-y-4">
                    <div className="inline-flex items-center gap-3 text-red-500 bg-red-500/10 px-6 py-2 rounded-full border border-red-500/20 animate-pulse">
                      <span className="text-sm font-black uppercase tracking-widest">⚠️ WRONG ACCOUNT Detected</span>
                    </div>
                    <p className="text-gray-400 text-xs leading-relaxed max-w-sm">
                      This account has <span className="text-white font-bold">0 ETH</span>. Please switch to your <span className="text-white font-bold">Imported Account</span> in the MetaMask extension to continue.
                    </p>
                  </div>
                ) : (
                  <div className="inline-flex items-center gap-3 text-green-400 bg-green-400/10 px-6 py-2 rounded-full border border-green-400/20">
                    <div className="w-2 h-2 bg-green-500 rounded-full animate-ping" />
                    <span className="text-sm font-black uppercase tracking-widest">FUNDED WALLET CONNECTED</span>
                  </div>
                )}
              </div>
            </div>

            <div className="flex flex-wrap justify-center gap-6">
              <Link href="/create" className="btn-primary px-10 py-4 shadow-2xl">
                START A BET
              </Link>
              <Link href="/challenges" className="px-10 py-4 border border-white/10 hover:bg-white/5 rounded-xl transition-all font-black uppercase tracking-widest text-xs">
                MY BETS
              </Link>
            </div>
          </div>
        ) : (
          <button onClick={handleConnect} className="btn-primary text-lg px-12 py-5 animate-in slide-in-from-bottom duration-700 shadow-indigo-500/20">
            CONNECT METAMASK
          </button>
        )}
      </div>

      <div className="mt-24 grid grid-cols-1 md:grid-cols-3 gap-8 w-full max-w-6xl z-10">
        {[
          { title: "🔒 Secure Escrow", desc: "Funds are locked in a smart contract and only released to the winner." },
          { title: "🤝 Mutual Agreement", desc: "Payout happens only when both participants agree on the outcome." },
          { title: "⚡ Instant Payout", desc: "No more chasing friends for money. Funds transfer instantly." }
        ].map((feat, i) => (
          <div key={i} className="glass-card hover:border-indigo-500/50 transition-colors group">
            <h3 className="text-xl font-bold mb-3 group-hover:text-indigo-400 transition-colors">{feat.title}</h3>
            <p className="text-gray-400 leading-relaxed font-medium text-sm">{feat.desc}</p>
          </div>
        ))}
      </div>
    </main>
  );
}
