"use client";

import { useState } from "react";

interface CreatePocketProps {
  onBack: () => void;
}

type SplitMode = "equal" | "random";

export function CreatePocket({ onBack }: CreatePocketProps) {
  const [amount, setAmount] = useState("");
  const [recipients, setRecipients] = useState("10");
  const [splitMode, setSplitMode] = useState<SplitMode>("equal");
  const [message, setMessage] = useState("");
  const [isCreating, setIsCreating] = useState(false);

  async function handleCreate() {
    if (!amount || !recipients) return;
    
    setIsCreating(true);
    try {
      // TODO: Smart contract interaction
      await new Promise((resolve) => setTimeout(resolve, 2000));
      alert("Red Pocket created! 🎉");
      onBack();
    } catch (error) {
      console.error("Failed to create pocket:", error);
      alert("Failed to create red pocket. Please try again.");
    } finally {
      setIsCreating(false);
    }
  }

  const totalAmount = parseFloat(amount) || 0;
  const recipientCount = parseInt(recipients) || 0;
  const perPerson = recipientCount > 0 ? totalAmount / recipientCount : 0;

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
            Create Red Pocket
          </h1>
        </div>

        {/* Form */}
        <div className="bg-white/90 backdrop-blur-sm rounded-3xl p-6 shadow-2xl border border-red-200/50 space-y-5 animate-[scale-in_0.5s_ease-out_0.1s_backwards]">
          {/* Amount */}
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">
              Total Amount (USDC)
            </label>
            <div className="relative">
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-2xl font-bold text-slate-400">
                $
              </span>
              <input
                type="number"
                step="0.01"
                min="0"
                placeholder="0.00"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                className="w-full pl-10 pr-4 py-4 rounded-xl border-2 border-slate-300 focus:border-orange-500 focus:outline-none text-2xl font-bold text-slate-900 placeholder:text-slate-300"
              />
            </div>
          </div>

          {/* Recipients */}
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">
              Number of Recipients
            </label>
            <input
              type="number"
              min="1"
              max="100"
              placeholder="10"
              value={recipients}
              onChange={(e) => setRecipients(e.target.value)}
              className="w-full px-4 py-3 rounded-xl border-2 border-slate-300 focus:border-orange-500 focus:outline-none text-lg font-semibold text-slate-900 placeholder:text-slate-400"
            />
          </div>

          {/* Split Mode */}
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">
              Distribution Mode
            </label>
            <div className="grid grid-cols-2 gap-3">
              <button
                onClick={() => setSplitMode("equal")}
                className={`py-3 rounded-xl border-2 font-semibold text-sm transition-all duration-200 ${
                  splitMode === "equal"
                    ? "border-orange-500 bg-orange-50 text-orange-700 shadow-md"
                    : "border-slate-300 bg-white text-slate-600 hover:border-slate-400"
                }`}
              >
                ⚖️ Equal Split
              </button>
              <button
                onClick={() => setSplitMode("random")}
                className={`py-3 rounded-xl border-2 font-semibold text-sm transition-all duration-200 ${
                  splitMode === "random"
                    ? "border-orange-500 bg-orange-50 text-orange-700 shadow-md"
                    : "border-slate-300 bg-white text-slate-600 hover:border-slate-400"
                }`}
              >
                🎲 Random
              </button>
            </div>
            <p className="text-xs text-slate-500 mt-2">
              {splitMode === "equal"
                ? "Everyone gets the same amount"
                : "Random amounts, more exciting!"}
            </p>
          </div>

          {/* Message */}
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">
              Message (Optional)
            </label>
            <textarea
              placeholder="Best wishes! 🎉"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              maxLength={100}
              rows={2}
              className="w-full px-4 py-3 rounded-xl border-2 border-slate-300 focus:border-orange-500 focus:outline-none text-sm text-slate-900 placeholder:text-slate-400 resize-none"
            />
          </div>

          {/* Preview */}
          {totalAmount > 0 && recipientCount > 0 && (
            <div className="bg-gradient-to-r from-red-50 to-orange-50 rounded-xl p-4 border border-red-200/50">
              <div className="text-xs text-slate-600 mb-1">Preview</div>
              <div className="text-lg font-bold text-slate-900">
                {splitMode === "equal"
                  ? `$${perPerson.toFixed(2)} per person`
                  : `$${(totalAmount * 0.1).toFixed(2)} - $${(totalAmount * 0.5).toFixed(2)} per person`}
              </div>
              <div className="text-xs text-slate-500 mt-1">
                {recipientCount} {recipientCount === 1 ? "recipient" : "recipients"} • FCFS
              </div>
            </div>
          )}

          {/* Create Button */}
          <button
            onClick={handleCreate}
            disabled={!amount || !recipients || isCreating}
            className="w-full py-4 rounded-xl bg-gradient-to-r from-red-500 via-orange-500 to-yellow-500 text-white font-bold text-lg shadow-xl hover:shadow-2xl active:scale-95 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isCreating ? "Creating..." : "🧧 Create Red Pocket"}
          </button>
        </div>

        {/* Info */}
        <div className="mt-4 text-center text-xs text-slate-500 animate-[fade-in_0.6s_ease-out_0.3s_backwards]">
          First come, first served • Powered by Base
        </div>
      </div>
    </div>
  );
}
