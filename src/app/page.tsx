"use client";

import { useState } from "react";
import { CreatePocket } from "@/components/create-pocket";
import { ClaimPocket } from "@/components/claim-pocket";

export default function Home() {
  const [view, setView] = useState<"home" | "create" | "claim">("home");
  const [pocketId, setPocketId] = useState<string | null>(null);

  if (view === "create") {
    return <CreatePocket onBack={() => setView("home")} />;
  }

  if (view === "claim" && pocketId) {
    return <ClaimPocket pocketId={pocketId} onBack={() => setView("home")} />;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-red-50 via-orange-50 to-yellow-50 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Hero */}
        <div className="text-center mb-8 animate-[fade-in_0.6s_ease-out]">
          <div className="text-7xl mb-4 animate-[bounce-in_0.8s_ease-out]">
            🧧
          </div>
          <h1 className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-red-600 via-orange-600 to-yellow-600 mb-2">
            Red Pocket
          </h1>
          <p className="text-slate-600 text-sm">
            Share lucky money with your friends
          </p>
        </div>

        {/* Actions */}
        <div className="space-y-4 animate-[slide-up_0.6s_ease-out_0.2s_backwards]">
          <button
            onClick={() => setView("create")}
            className="w-full py-4 rounded-2xl bg-gradient-to-r from-red-500 via-orange-500 to-yellow-500 text-white font-bold text-lg shadow-xl hover:shadow-2xl active:scale-95 transition-all duration-300"
          >
            🎁 Create Red Pocket
          </button>

          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-slate-300"></div>
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="px-4 bg-gradient-to-br from-red-50 via-orange-50 to-yellow-50 text-slate-500">
                or
              </span>
            </div>
          </div>

          <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-4 border border-slate-200 shadow-lg">
            <label className="block text-sm font-semibold text-slate-700 mb-2">
              Enter Red Pocket ID
            </label>
            <div className="flex gap-2">
              <input
                type="text"
                placeholder="e.g., abc123"
                value={pocketId || ""}
                onChange={(e) => setPocketId(e.target.value)}
                className="flex-1 px-4 py-3 rounded-xl border-2 border-slate-300 focus:border-orange-500 focus:outline-none text-slate-900 placeholder:text-slate-400"
              />
              <button
                onClick={() => pocketId && setView("claim")}
                disabled={!pocketId}
                className="px-6 py-3 rounded-xl bg-gradient-to-r from-orange-500 to-yellow-500 text-white font-bold disabled:opacity-50 disabled:cursor-not-allowed active:scale-95 transition-all duration-200 shadow-md hover:shadow-lg"
              >
                Open
              </button>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="text-center mt-8 text-xs text-slate-500 animate-[fade-in_0.6s_ease-out_0.4s_backwards]">
          Powered by Base • FCFS Distribution
        </div>
      </div>
    </div>
  );
}
