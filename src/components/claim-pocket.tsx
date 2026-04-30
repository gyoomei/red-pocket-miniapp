"use client";

import { useState, useEffect } from "react";

interface ClaimPocketProps {
  pocketId: string;
  onBack: () => void;
}

interface PocketData {
  creator: string;
  totalAmount: number;
  claimed: number;
  remaining: number;
  recipients: number;
  message: string;
  splitMode: "equal" | "random";
}

export function ClaimPocket({ pocketId, onBack }: ClaimPocketProps) {
  const [pocketData, setPocketData] = useState<PocketData | null>(null);
  const [isClaimed, setIsClaimed] = useState(false);
  const [claimedAmount, setClaimedAmount] = useState(0);
  const [isClaiming, setIsClaiming] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadPocketData();
  }, [pocketId]);

  async function loadPocketData() {
    setIsLoading(true);
    try {
      // TODO: Fetch from smart contract
      await new Promise((resolve) => setTimeout(resolve, 1000));
      
      // Mock data
      setPocketData({
        creator: "gyoomei",
        totalAmount: 10,
        claimed: 3,
        remaining: 7,
        recipients: 10,
        message: "Happy New Year! 🎉",
        splitMode: "equal",
      });
    } catch (error) {
      console.error("Failed to load pocket:", error);
      alert("Failed to load red pocket. Please try again.");
    } finally {
      setIsLoading(false);
    }
  }

  async function handleClaim() {
    if (!pocketData) return;
    
    setIsClaiming(true);
    try {
      // TODO: Smart contract interaction
      await new Promise((resolve) => setTimeout(resolve, 2000));
      
      const amount = pocketData.splitMode === "equal"
        ? pocketData.totalAmount / pocketData.recipients
        : Math.random() * (pocketData.totalAmount * 0.5) + (pocketData.totalAmount * 0.1);
      
      setClaimedAmount(amount);
      setIsClaimed(true);
    } catch (error) {
      console.error("Failed to claim:", error);
      alert("Failed to claim red pocket. Please try again.");
    } finally {
      setIsClaiming(false);
    }
  }

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-red-50 via-orange-50 to-yellow-50 flex items-center justify-center">
        <div className="text-center">
          <div className="text-6xl mb-4 animate-[bounce-in_0.8s_ease-out_infinite]">
            🧧
          </div>
          <div className="text-slate-600">Loading red pocket...</div>
        </div>
      </div>
    );
  }

  if (!pocketData) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-red-50 via-orange-50 to-yellow-50 flex items-center justify-center p-4">
        <div className="text-center">
          <div className="text-6xl mb-4">😢</div>
          <div className="text-xl font-bold text-slate-900 mb-2">
            Red Pocket Not Found
          </div>
          <button
            onClick={onBack}
            className="mt-4 px-6 py-3 rounded-xl bg-gradient-to-r from-orange-500 to-yellow-500 text-white font-bold active:scale-95 transition-all duration-200"
          >
            Go Back
          </button>
        </div>
      </div>
    );
  }

  if (isClaimed) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-red-50 via-orange-50 to-yellow-50 flex items-center justify-center p-4">
        <div className="w-full max-w-md text-center">
          <div className="text-8xl mb-6 animate-[bounce-in_0.8s_ease-out]">
            🎉
          </div>
          <div className="bg-white/90 backdrop-blur-sm rounded-3xl p-8 shadow-2xl border border-red-200/50 animate-[scale-in_0.5s_ease-out_0.2s_backwards]">
            <div className="text-sm text-slate-600 mb-2">You received</div>
            <div className="text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-red-600 via-orange-600 to-yellow-600 mb-6">
              ${claimedAmount.toFixed(2)}
            </div>
            <div className="text-xs text-slate-500 mb-6">
              {pocketData.message}
            </div>
            <button
              onClick={onBack}
              className="w-full py-3 rounded-xl bg-gradient-to-r from-orange-500 to-yellow-500 text-white font-bold active:scale-95 transition-all duration-200"
            >
              Done
            </button>
          </div>
        </div>
      </div>
    );
  }

  const progress = (pocketData.claimed / pocketData.recipients) * 100;
  const isExhausted = pocketData.remaining === 0;

  return (
    <div className="min-h-screen bg-gradient-to-br from-red-50 via-orange-50 to-yellow-50 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Header */}
        <div className="flex items-center gap-3 mb-6 animate-[fade-in_0.4s_ease-out]">
          <button
            onClick={onBack}
            className="w-10 h-10 flex items-center justify-center rounded-full bg-white/80 backdrop-blur-sm text-slate-700 hover:bg-white active:scale-95 transition-all duration-200 shadow-md"
          >
            ←
          </button>
          <h1 className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-red-600 to-orange-600">
            Red Pocket
          </h1>
        </div>

        {/* Red Pocket Card */}
        <div className="bg-gradient-to-br from-red-500 via-orange-500 to-yellow-500 rounded-3xl p-8 shadow-2xl mb-6 animate-[scale-in_0.5s_ease-out_0.1s_backwards] relative overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.3),transparent_50%)]" />
          
          <div className="relative z-10 text-center">
            <div className="text-7xl mb-4 animate-[bounce-in_0.8s_ease-out_0.3s_backwards]">
              🧧
            </div>
            <div className="text-white/90 text-sm mb-2">
              From @{pocketData.creator}
            </div>
            <div className="text-white text-lg font-semibold mb-6">
              {pocketData.message}
            </div>
            
            {/* Progress */}
            <div className="bg-white/20 backdrop-blur-sm rounded-xl p-4 mb-4">
              <div className="flex justify-between text-white text-sm mb-2">
                <span>{pocketData.claimed} claimed</span>
                <span>{pocketData.remaining} left</span>
              </div>
              <div className="w-full h-2 bg-white/30 rounded-full overflow-hidden">
                <div
                  className="h-full bg-white rounded-full transition-all duration-500"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>

            {/* Claim Button */}
            {!isExhausted ? (
              <button
                onClick={handleClaim}
                disabled={isClaiming}
                className="w-full py-4 rounded-xl bg-white text-transparent bg-clip-text bg-gradient-to-r from-red-600 to-orange-600 font-bold text-lg shadow-xl hover:shadow-2xl active:scale-95 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isClaiming ? "Opening..." : "🎁 Open Red Pocket"}
              </button>
            ) : (
              <div className="py-4 text-white/80 font-semibold">
                All claimed! 😢
              </div>
            )}
          </div>
        </div>

        {/* Info */}
        <div className="text-center text-xs text-slate-500 animate-[fade-in_0.6s_ease-out_0.3s_backwards]">
          {pocketData.splitMode === "equal" ? "Equal split" : "Random amounts"} • FCFS
        </div>
      </div>
    </div>
  );
}
