import { useState } from "react";
import { Prices } from "../types";
import { usePolling } from "../hooks/usePolling";

interface Props {
  prices: Prices | null;
}

interface AnalysisResult {
  symbol: string;
  current_price: number;
  suggestion: "BUY" | "SELL" | "HOLD";
  reasoning: string;
  active_engines: string[];
}

export default function AICopilot({ prices }: Props) {
  const { data: watchlistSymbols } = usePolling<string[]>("/api/watchlist", 3000);
  const symbols = watchlistSymbols || (prices ? Object.keys(prices) : []);
  const [symbol, setSymbol] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [error, setError] = useState("");

  const selectedSymbol = symbol || symbols[0] || "";

  const handleAnalyze = async () => {
    if (!selectedSymbol) return;
    setLoading(true);
    setError("");
    setResult(null);

    try {
      const res = await fetch(`/api/copilot/analyze?symbol=${selectedSymbol}`);
      const data = await res.json();
      if (!res.ok) {
        setError(data.detail || "Analysis failed");
      } else {
        setResult(data);
      }
    } catch (err: any) {
      setError(err.message || "Network error");
    } finally {
      setLoading(false);
    }
  };

  const getSuggestionColor = (suggestion: string) => {
    if (suggestion === "BUY") return "text-green-400 bg-green-900/40 border-green-800";
    if (suggestion === "SELL") return "text-red-400 bg-red-900/40 border-red-800";
    return "text-yellow-400 bg-yellow-900/40 border-yellow-800";
  };

  return (
    <div className="bg-gray-800 rounded-lg p-5 border border-purple-700/50 relative overflow-hidden">
      {/* AI glow effect */}
      <div className="absolute -top-10 -right-10 w-32 h-32 bg-purple-600 rounded-full blur-3xl opacity-20"></div>

      <div className="flex items-center gap-2 mb-4">
        <svg className="w-5 h-5 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
        </svg>
        <h2 className="text-sm font-medium text-purple-400 uppercase tracking-wide">
          AI Trading Copilot
        </h2>
      </div>

      <div className="space-y-4">
        <div className="flex gap-2">
          <select
            value={selectedSymbol}
            onChange={(e) => setSymbol(e.target.value)}
            className="flex-1 bg-gray-900 border border-gray-700 rounded px-3 py-2 text-sm text-white focus:outline-none focus:border-purple-500"
          >
            {symbols.map((s) => (
              <option key={s} value={s}>{s}</option>
            ))}
          </select>
          <button
            onClick={handleAnalyze}
            disabled={loading || !selectedSymbol}
            className={`px-4 py-2 rounded font-bold text-sm transition-colors ${
              loading ? "bg-gray-700 text-gray-500 cursor-wait" : "bg-purple-600 hover:bg-purple-500 text-white"
            }`}
          >
            {loading ? "Analyzing..." : "Analyze"}
          </button>
        </div>

        {error && (
          <div className="text-sm px-3 py-2 rounded bg-red-900/40 text-red-400 border border-red-800">
            {error}
          </div>
        )}

        {result && (
          <div className="mt-4 space-y-3 animate-fade-in">
            <div className="flex justify-between items-center">
              <span className="text-gray-400 text-sm">Actionable Suggestion:</span>
              <span className={`px-3 py-1 rounded text-xs font-bold border ${getSuggestionColor(result.suggestion)}`}>
                {result.suggestion}
              </span>
            </div>
            
            <div className="bg-gray-900/50 p-3 rounded border border-gray-700">
              <p className="text-sm text-gray-300 leading-relaxed italic">"{result.reasoning}"</p>
            </div>

            <div className="pt-2 border-t border-gray-700/50">
              <span className="text-xs text-gray-500 block mb-1">Synthesized using engines:</span>
              <div className="flex flex-wrap gap-1">
                {result.active_engines.map((engine, idx) => (
                  <span key={idx} className="text-[10px] px-2 py-0.5 rounded-full bg-gray-700 text-gray-300">
                    {engine}
                  </span>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
